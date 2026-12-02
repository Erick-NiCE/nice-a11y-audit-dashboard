import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef } from 'react';
import { IconX, OverlayPortal, cx, useControllable, useFloating, useFocusScope, usePresence, useTriggerAria, } from '../Overlay/overlayKit.js';
/**
 * A popover: a small floating panel attached to a trigger.
 *
 * Portaled to <body> with the active theme, positioned against the trigger
 * with its own collision handling (flip, shift, height cap) and re-positioned
 * on scroll and resize. In `click` mode focus moves into it and returns to
 * the trigger on close; Escape, a press outside and Tab all close it. The
 * trigger gets `aria-haspopup`, `aria-expanded` and `aria-controls`.
 *
 * Usage: use it for a few lines of help, a small form or a picker that
 * belongs to one control. Pass a real `Button` as the child. Give it a
 * `title` when the content is more than a sentence. Use `trigger="hover"`
 * only for supplementary, non-essential detail.
 *
 * Don't: don't put a long form or anything people need to keep open while
 * they work elsewhere in it (use `SidePanel` or `Modal`); don't use it for a
 * plain label, that is `Tooltip`; don't open it from hover alone when the
 * content is required, touch and keyboard users need `click`.
 */
export function Popover(props) {
    const { children, content, title, ariaLabel, open: openProp, defaultOpen = false, onOpenChange, trigger = 'click', placement = 'bottom', arrow = true, offset = 10, maxWidth = 320, showClose = true, closeLabel = 'Close', hoverDelay = 150, className, style, } = props;
    const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
    const wrapRef = useRef(null);
    const returnRef = useRef(null);
    const id = useId();
    const timer = useRef(0);
    const { mounted, shown } = usePresence(open, 140);
    useTriggerAria(wrapRef, { open, popup: 'dialog', controls: id });
    useEffect(() => {
        returnRef.current =
            wrapRef.current?.querySelector('button, a[href], [tabindex]') ?? null;
    }, [open]);
    useEffect(() => () => window.clearTimeout(timer.current), []);
    const schedule = (next, delay) => {
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setOpen(next), delay);
    };
    const wrapHandlers = trigger === 'click'
        ? {
            onClick: (event) => {
                // Presses on the wrapper's own padding are not the trigger's.
                if (event.target === event.currentTarget)
                    return;
                setOpen(!open);
            },
        }
        : {
            onMouseEnter: () => schedule(true, hoverDelay),
            onMouseLeave: () => schedule(false, 120),
            onFocus: () => schedule(true, 0),
            onBlur: () => schedule(false, 120),
        };
    return (_jsxs(_Fragment, { children: [_jsx("span", { ref: wrapRef, className: "lynn-popover-anchor", ...wrapHandlers, children: children }), mounted ? (_jsx(PopoverLayer, { id: id, open: open, shown: shown, wrapRef: wrapRef, returnRef: returnRef, title: title, ariaLabel: ariaLabel, trigger: trigger, placement: placement, arrow: arrow, offset: offset, maxWidth: maxWidth, showClose: showClose, closeLabel: closeLabel, className: className, style: style, onDismiss: () => setOpen(false), onHoverEnter: () => schedule(true, 0), onHoverLeave: () => schedule(false, 120), children: content })) : null] }));
}
function PopoverLayer(props) {
    const { open, wrapRef, onDismiss } = props;
    return (_jsx(OverlayPortal, { active: open, layer: {
            kind: 'anchored',
            escape: open,
            outside: open,
            trigger: () => wrapRef.current,
            dismiss: () => onDismiss(),
        }, children: _jsx(PopoverSurface, { ...props }) }));
}
function PopoverSurface(props) {
    const { id, open, shown, wrapRef, returnRef, title, ariaLabel, trigger, placement, arrow, offset, maxWidth, showClose, closeLabel, className, style, onDismiss, onHoverEnter, onHoverLeave, children, } = props;
    const ref = useRef(null);
    const titleId = useId();
    const { position, style: floatStyle } = useFloating({
        open: true,
        anchor: () => wrapRef.current,
        floatingRef: ref,
        placement,
        offset,
    });
    useFocusScope(open, ref, {
        returnFocus: returnRef,
        skipInitialFocus: trigger === 'hover',
        ready: position != null,
    });
    const hover = trigger === 'hover';
    return (_jsxs("div", { ref: ref, id: id, className: cx('lynn-popover', className), style: { ...floatStyle, maxWidth, ...style }, role: hover ? 'group' : 'dialog', "aria-label": title == null ? ariaLabel : undefined, "aria-labelledby": title != null ? titleId : undefined, tabIndex: -1, "data-side": position?.side ?? 'bottom', "data-state": shown && position ? 'open' : 'closed', onMouseEnter: hover ? onHoverEnter : undefined, onMouseLeave: hover ? onHoverLeave : undefined, children: [arrow ? _jsx("span", { className: "lynn-popover-arrow", "aria-hidden": "true" }) : null, title != null ? (_jsxs("div", { className: "lynn-popover-header", children: [_jsx("h2", { className: "lynn-popover-title", id: titleId, children: title }), showClose && !hover ? (_jsx("button", { type: "button", className: "lynn-overlay-close lynn-popover-close", "aria-label": closeLabel, onClick: onDismiss, children: _jsx(IconX, { size: 14 }) })) : null] })) : null, _jsx("div", { className: "lynn-popover-body", children: children })] }));
}
