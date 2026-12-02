import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
import { IconCheckSmall, IconChevronRight, OverlayPortal, cx, useControllable, useFloating, useFocusScope, usePresence, useTriggerAria, } from '../Overlay/overlayKit.js';
/**
 * An action menu.
 *
 * Portaled, themed and positioned with its own collision handling. Keyboard:
 * Enter, Space or Arrow Down on the trigger opens it (Arrow Up opens at the
 * last item); inside, Arrow Up and Down move (wrapping), Home and End jump,
 * typing a letter jumps to the next match, Enter or Space selects, Arrow
 * Right opens a submenu and Arrow Left closes it, Escape closes the top menu
 * and returns focus to the trigger, Tab closes everything. Items use
 * `menuitem`, `menuitemcheckbox` and `menuitemradio` with real focus, not
 * `aria-activedescendant`.
 *
 * Usage: describe the menu as data in `items`. Group related actions with a
 * `{ type: 'separator' }` and name a group with `{ type: 'label' }`. Put the
 * destructive action last, marked `danger`. Nest with an item's `items`, one
 * level is plenty. A `checkbox` or `radio` item reads its `checked` from you;
 * flip your state in `onSelect`.
 *
 * Don't: don't use it to choose a value for a form field (that is
 * `Dropdown`), for page navigation (use links), or for content that is not a
 * list of actions. Don't hide the only way to do something in a menu with no
 * visible trigger label, and give an icon-only trigger an `aria-label`.
 */
export function Menu(props) {
    const { children, items, ariaLabel, onSelect, open: openProp, defaultOpen = false, onOpenChange, placement = 'bottom-start', minWidth = 200, className, style, } = props;
    const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
    const wrapRef = useRef(null);
    const returnRef = useRef(null);
    const [via, setVia] = useState('pointer');
    const [edge, setEdge] = useState('first');
    const id = useId();
    const { mounted, shown } = usePresence(open, 120);
    useTriggerAria(wrapRef, { open, popup: 'menu', controls: id });
    useEffect(() => {
        returnRef.current =
            wrapRef.current?.querySelector('button, a[href], [tabindex]') ?? null;
    }, [open]);
    const onClick = (event) => {
        if (event.target === event.currentTarget)
            return;
        // `detail` is 0 for a click synthesized from Enter or Space.
        setVia(event.detail === 0 ? 'keyboard' : 'pointer');
        setEdge('first');
        setOpen(!open);
    };
    const onKeyDown = (event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')
            return;
        event.preventDefault();
        setVia('keyboard');
        setEdge(event.key === 'ArrowUp' ? 'last' : 'first');
        setOpen(true);
    };
    return (_jsxs(_Fragment, { children: [_jsx("span", { ref: wrapRef, className: "lynn-menu-anchor", onClick: onClick, onKeyDown: onKeyDown, children: children }), mounted ? (_jsx(MenuList, { id: id, level: 0, open: open, shown: shown, items: items, ariaLabel: ariaLabel, anchor: () => wrapRef.current, placement: placement, minWidth: minWidth, className: className, style: style, focusEdge: via === 'keyboard' ? edge : null, returnRef: returnRef, rootTrigger: () => wrapRef.current, closeAll: () => setOpen(false), closeSelf: () => setOpen(false), onPick: (item) => {
                    item.onSelect?.();
                    onSelect?.(item.id);
                } })) : null] }));
}
function MenuList(props) {
    const { open, anchor, rootTrigger, closeAll, closeSelf } = props;
    return (_jsx(OverlayPortal, { active: open, layer: {
            kind: 'anchored',
            escape: open,
            outside: open,
            trigger: anchor,
            tabReturn: rootTrigger,
            dismiss: (reason) => {
                // Tab leaves the whole menu; Escape and outside peel one level.
                if (reason === 'tab')
                    closeAll();
                else
                    closeSelf();
            },
        }, children: _jsx(MenuSurface, { ...props }) }));
}
function MenuSurface(props) {
    const { id, level, open, shown, items, ariaLabel, anchor, placement, minWidth, className, style, focusEdge, returnRef, rootTrigger, closeAll, closeSelf, onPick, } = props;
    const ref = useRef(null);
    const itemRefs = useRef([]);
    const [openSub, setOpenSub] = useState(null);
    const typed = useRef({ buffer: '', timer: 0 });
    const subTimer = useRef(0);
    const { position, style: floatStyle } = useFloating({
        open: true,
        anchor,
        floatingRef: ref,
        placement: level === 0 ? placement : 'right-start',
        offset: level === 0 ? 6 : 2,
    });
    useFocusScope(open, ref, {
        returnFocus: returnRef,
        // Pointer-opened root menus leave focus on the list so no item looks
        // pre-selected; submenus and keyboard opens focus an item.
        skipInitialFocus: true,
    });
    const actionIndex = [];
    items.forEach((item, i) => {
        if (item.type !== 'separator' && item.type !== 'label')
            actionIndex.push(i);
    });
    const focusAt = (n) => {
        const count = actionIndex.length;
        if (count === 0)
            return;
        const target = itemRefs.current[actionIndex[((n % count) + count) % count]];
        target?.focus({ preventScroll: true });
    };
    const currentN = () => {
        const active = document.activeElement;
        return actionIndex.findIndex((i) => itemRefs.current[i] === active);
    };
    // Place focus once the menu has a position (it is `visibility: hidden`
    // until then and hidden elements cannot take focus).
    const placed = position != null;
    useEffect(() => {
        if (!placed)
            return;
        if (focusEdge === 'first')
            focusAt(0);
        else if (focusEdge === 'last')
            focusAt(actionIndex.length - 1);
        else
            ref.current?.focus({ preventScroll: true });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [placed]);
    useEffect(() => () => {
        window.clearTimeout(typed.current.timer);
        window.clearTimeout(subTimer.current);
    }, []);
    const onKeyDown = (event) => {
        // React bubbles synthetic events out of a submenu's portal into this
        // list; only act on keys that really happened inside this list.
        if (!event.currentTarget.contains(event.target))
            return;
        const n = currentN();
        const key = event.key;
        if (key === 'ArrowDown') {
            event.preventDefault();
            focusAt(n < 0 ? 0 : n + 1);
        }
        else if (key === 'ArrowUp') {
            event.preventDefault();
            focusAt(n < 0 ? actionIndex.length - 1 : n - 1);
        }
        else if (key === 'Home') {
            event.preventDefault();
            focusAt(0);
        }
        else if (key === 'End') {
            event.preventDefault();
            focusAt(actionIndex.length - 1);
        }
        else if (key === 'ArrowRight') {
            const item = n >= 0 ? items[actionIndex[n]] : null;
            if (item?.items) {
                event.preventDefault();
                setOpenSub(item.id);
            }
        }
        else if (key === 'ArrowLeft' && level > 0) {
            event.preventDefault();
            event.stopPropagation();
            closeSelf();
        }
        else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey && key !== ' ') {
            const t = typed.current;
            window.clearTimeout(t.timer);
            t.buffer += key.toLowerCase();
            t.timer = window.setTimeout(() => (t.buffer = ''), 500);
            const start = t.buffer.length > 1 ? Math.max(n, 0) : n + 1;
            for (let step = 0; step < actionIndex.length; step += 1) {
                const k = (((start + step) % actionIndex.length) + actionIndex.length) % actionIndex.length;
                const el = itemRefs.current[actionIndex[k]];
                if (el?.textContent?.trim().toLowerCase().startsWith(t.buffer)) {
                    el.focus({ preventScroll: true });
                    break;
                }
            }
        }
    };
    const select = (item) => {
        if (item.disabled)
            return;
        if (item.items) {
            setOpenSub(item.id);
            return;
        }
        onPick(item);
        if (!item.keepOpen)
            closeAll();
    };
    return (_jsx("div", { ref: ref, id: id, className: cx('lynn-menu', className), style: { ...floatStyle, minWidth, ...style }, role: "menu", "aria-label": ariaLabel, "aria-orientation": "vertical", tabIndex: -1, "data-side": position?.side ?? 'bottom', "data-state": shown && position ? 'open' : 'closed', onKeyDown: onKeyDown, children: items.map((item, index) => {
            if (item.type === 'separator') {
                return _jsx("div", { className: "lynn-menu-separator", role: "separator" }, `sep-${index}`);
            }
            if (item.type === 'label') {
                return (_jsx("div", { className: "lynn-menu-label", role: "presentation", children: item.label }, `label-${index}`));
            }
            const role = item.type === 'checkbox'
                ? 'menuitemcheckbox'
                : item.type === 'radio'
                    ? 'menuitemradio'
                    : 'menuitem';
            const hasSub = item.items != null;
            const subOpen = hasSub && openSub === item.id;
            const common = {
                ref: (el) => {
                    itemRefs.current[index] = el;
                },
                className: cx('lynn-menu-item', item.danger && 'lynn-menu-item-danger', subOpen && 'lynn-menu-item-open'),
                role,
                tabIndex: -1,
                'aria-disabled': item.disabled || undefined,
                'aria-checked': item.type === 'checkbox' || item.type === 'radio' ? !!item.checked : undefined,
                'aria-haspopup': hasSub ? 'menu' : undefined,
                'aria-expanded': hasSub ? subOpen : undefined,
                onMouseEnter: (e) => {
                    if (!item.disabled)
                        e.currentTarget.focus({ preventScroll: true });
                    window.clearTimeout(subTimer.current);
                    if (hasSub && !item.disabled) {
                        subTimer.current = window.setTimeout(() => setOpenSub(item.id), 140);
                    }
                    else if (openSub != null) {
                        subTimer.current = window.setTimeout(() => setOpenSub(null), 140);
                    }
                },
            };
            const inner = (_jsxs(_Fragment, { children: [_jsx("span", { className: "lynn-menu-mark", "aria-hidden": "true", children: item.type === 'checkbox' || item.type === 'radio'
                            ? item.checked
                                ? item.type === 'radio'
                                    ? _jsx("span", { className: "lynn-menu-radio-dot" })
                                    : _jsx(IconCheckSmall, { size: 14 })
                                : null
                            : item.icon }), _jsxs("span", { className: "lynn-menu-text", children: [_jsx("span", { className: "lynn-menu-label-text", children: item.label }), item.description != null ? (_jsx("span", { className: "lynn-menu-desc", children: item.description })) : null] }), item.shortcut ? _jsx("kbd", { className: "lynn-menu-shortcut", children: item.shortcut }) : null, hasSub ? (_jsx("span", { className: "lynn-menu-chevron", "aria-hidden": "true", children: _jsx(IconChevronRight, { size: 14 }) })) : null] }));
            return (_jsxs("div", { className: "lynn-menu-row", children: [item.href != null && !item.disabled ? (_jsx("a", { ...common, href: item.href, onClick: () => {
                            onPick(item);
                            closeAll();
                        }, children: inner })) : (_jsx("button", { ...common, type: "button", onClick: () => select(item), children: inner })), subOpen ? (_jsx(MenuList, { level: level + 1, open: true, shown: true, items: item.items, ariaLabel: typeof item.label === 'string' ? item.label : undefined, anchor: () => itemRefs.current[index] ?? null, placement: "right-start", minWidth: minWidth, focusEdge: "first", rootTrigger: rootTrigger, closeAll: closeAll, closeSelf: () => setOpenSub(null), onPick: onPick })) : null] }, item.id));
        }) }));
}
