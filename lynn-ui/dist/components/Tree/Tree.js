import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from 'react';
import { useControllable } from '../Calendar/useControllable.js';
import { CheckIcon, ChevronRightIcon } from '../Calendar/icons.js';
/**
 * An expandable, selectable tree view.
 *
 * Follows the WAI-ARIA tree pattern: `role="tree"` with `treeitem` rows and
 * `group` children, roving tabindex (one row in the tab order), and the
 * standard keys. Up and Down move through visible rows; Right opens a branch
 * or steps into its first child; Left closes a branch or steps to the parent;
 * Home and End jump to the first and last visible row; Enter activates; Space
 * selects; `*` opens every branch at the current level; typing a letter jumps
 * to the next row starting with it.
 *
 * Usage: pass `nodes` as nested `{ id, label, children }`. Ids must be unique
 * across the whole tree. Selection and expansion are each controlled or
 * uncontrolled (`selected`/`defaultSelected`, `expanded`/`defaultExpanded`).
 * `selectionMode="multiple"` toggles on click and Space; a selected row also
 * shows a check, so selection is never color alone. Use a `DataTable` for
 * tabular data and `Accordion` for a handful of flat sections.
 *
 * Don't: don't reuse an id in two branches, expansion and focus key off it.
 * Don't nest interactive controls inside `label`, it is plain text by design.
 * Don't render tens of thousands of rows eagerly, collapsed branches are
 * not rendered but expanded ones all are; there is no virtualization.
 * Lynn-designed, not yet validated against product designs.
 */
export function Tree(props) {
    const { nodes, selectionMode = 'single', selected, defaultSelected = [], onSelectedChange, expanded, defaultExpanded = [], onExpandedChange, onActivate, className, style, } = props;
    const rootRef = useRef(null);
    const [sel, setSel] = useControllable(selected, defaultSelected, onSelectedChange);
    const [open, setOpen] = useControllable(expanded, defaultExpanded, onExpandedChange);
    const openSet = useMemo(() => new Set(open), [open]);
    const selSet = useMemo(() => new Set(sel), [sel]);
    const rows = useMemo(() => {
        const out = [];
        const walk = (list, level, parentId) => {
            list.forEach((node, i) => {
                out.push({ node, level, parentId, pos: i + 1, size: list.length });
                if (node.children && openSet.has(node.id))
                    walk(node.children, level + 1, node.id);
            });
        };
        walk(nodes, 1, null);
        return out;
    }, [nodes, openSet]);
    const [focusId, setFocusId] = useState(null);
    const wantFocus = useRef(false);
    const tabId = rows.some((r) => r.node.id === focusId) ? focusId : (rows[0]?.node.id ?? null);
    useEffect(() => {
        if (!wantFocus.current)
            return;
        wantFocus.current = false;
        if (tabId)
            rootRef.current?.querySelector(`[data-id="${CSS.escape(tabId)}"]`)?.focus();
    });
    const typeahead = useRef({ buffer: '', timer: 0 });
    const isBranch = (n) => n.children != null;
    const toggleOpen = (id, next) => {
        const isOpen = openSet.has(id);
        const want = next ?? !isOpen;
        if (want === isOpen)
            return;
        setOpen(want ? [...open, id] : open.filter((x) => x !== id));
    };
    const select = (node) => {
        if (selectionMode === 'none' || node.disabled)
            return;
        if (selectionMode === 'single') {
            if (!(sel.length === 1 && sel[0] === node.id))
                setSel([node.id]);
        }
        else {
            setSel(selSet.has(node.id) ? sel.filter((x) => x !== node.id) : [...sel, node.id]);
        }
    };
    const focusRow = (id) => {
        wantFocus.current = true;
        setFocusId(id);
    };
    const onKeyDown = (event) => {
        const el = event.target.closest('[role="treeitem"]');
        if (!el || event.ctrlKey || event.metaKey || event.altKey)
            return;
        const id = el.dataset.id;
        const index = rows.findIndex((r) => r.node.id === id);
        if (index < 0)
            return;
        const row = rows[index];
        const key = event.key;
        const go = (i) => {
            const target = rows[Math.max(0, Math.min(rows.length - 1, i))];
            if (target)
                focusRow(target.node.id);
        };
        switch (key) {
            case 'ArrowDown':
                event.preventDefault();
                go(index + 1);
                return;
            case 'ArrowUp':
                event.preventDefault();
                go(index - 1);
                return;
            case 'Home':
                event.preventDefault();
                go(0);
                return;
            case 'End':
                event.preventDefault();
                go(rows.length - 1);
                return;
            case 'ArrowRight':
                event.preventDefault();
                if (isBranch(row.node)) {
                    if (!openSet.has(id))
                        toggleOpen(id, true);
                    else if (row.node.children.length)
                        go(index + 1);
                }
                return;
            case 'ArrowLeft':
                event.preventDefault();
                if (isBranch(row.node) && openSet.has(id))
                    toggleOpen(id, false);
                else if (row.parentId)
                    focusRow(row.parentId);
                return;
            case 'Enter':
                event.preventDefault();
                select(row.node);
                if (!row.node.disabled)
                    onActivate?.(row.node);
                return;
            case ' ':
                event.preventDefault();
                select(row.node);
                return;
            case '*': {
                event.preventDefault();
                const siblings = rows.filter((r) => r.parentId === row.parentId).map((r) => r.node);
                const ids = siblings.filter(isBranch).map((n) => n.id);
                setOpen(Array.from(new Set([...open, ...ids])));
                return;
            }
            default:
        }
        if (key.length === 1 && /\S/.test(key)) {
            const ta = typeahead.current;
            clearTimeout(ta.timer);
            ta.buffer += key.toLowerCase();
            ta.timer = setTimeout(() => (ta.buffer = ''), 500);
            // A single repeated letter cycles; a longer prefix searches from here.
            const cycle = ta.buffer.length > 1 && ta.buffer.split('').every((c) => c === ta.buffer[0]);
            const needle = cycle ? ta.buffer[0] : ta.buffer;
            const startAt = ta.buffer.length === 1 || cycle ? index + 1 : index;
            for (let step = 0; step < rows.length; step++) {
                const candidate = rows[(startAt + step) % rows.length];
                if (candidate.node.label.toLowerCase().startsWith(needle)) {
                    focusRow(candidate.node.id);
                    break;
                }
            }
        }
    };
    const renderLevel = (list, level) => list.map((node, i) => {
        const branch = isBranch(node);
        const isOpen = branch && openSet.has(node.id);
        const isSel = selSet.has(node.id);
        const cls = [
            'lynn-tree-row',
            isSel ? 'lynn-tree-row-selected' : null,
            node.disabled ? 'lynn-tree-row-disabled' : null,
        ]
            .filter(Boolean)
            .join(' ');
        return (_jsxs("li", { role: "treeitem", "data-id": node.id, className: "lynn-tree-item", tabIndex: node.id === tabId ? 0 : -1, "aria-level": level, "aria-setsize": list.length, "aria-posinset": i + 1, "aria-expanded": branch ? isOpen : undefined, "aria-selected": selectionMode === 'none' ? undefined : isSel, "aria-disabled": node.disabled || undefined, onFocus: (event) => {
                if (event.target === event.currentTarget)
                    setFocusId(node.id);
            }, children: [_jsxs("div", { className: cls, style: { paddingLeft: `calc(var(--lynn-space-sm) + ${level - 1} * var(--lynn-tree-indent))` }, onClick: () => {
                        setFocusId(node.id);
                        select(node);
                    }, onDoubleClick: () => !node.disabled && onActivate?.(node), children: [branch ? (_jsx("span", { className: isOpen ? 'lynn-tree-twist lynn-tree-twist-open' : 'lynn-tree-twist', onClick: (event) => {
                                event.stopPropagation();
                                setFocusId(node.id);
                                toggleOpen(node.id);
                            }, children: _jsx(ChevronRightIcon, { size: 14 }) })) : (_jsx("span", { className: "lynn-tree-twist lynn-tree-twist-leaf" })), node.icon ? (_jsx("span", { className: "lynn-tree-icon", "aria-hidden": "true", children: node.icon })) : null, _jsx("span", { className: "lynn-tree-label", children: node.label }), isSel ? _jsx(CheckIcon, { size: 14, className: "lynn-tree-check" }) : null] }), branch && isOpen && node.children.length ? (_jsx("ul", { role: "group", className: "lynn-tree-group", children: renderLevel(node.children, level + 1) })) : null] }, node.id));
    });
    return (_jsx("ul", { ref: rootRef, role: "tree", "aria-label": props['aria-label'], "aria-labelledby": props['aria-labelledby'], "aria-multiselectable": selectionMode === 'multiple' || undefined, className: ['lynn-tree', className].filter(Boolean).join(' '), style: style, onKeyDown: onKeyDown, children: renderLevel(nodes, 1) }));
}
