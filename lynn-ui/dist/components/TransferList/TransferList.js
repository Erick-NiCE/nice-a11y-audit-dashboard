import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useControllable } from '../Calendar/useControllable.js';
import { ChevronLeftIcon, ChevronRightIcon, ChevronsLeftIcon, ChevronsRightIcon, SearchIcon } from '../Calendar/icons.js';
/**
 * A dual list: pick items on the left, move them to the right, and back.
 *
 * Every row is a real checkbox, so keyboard and screen reader behavior is
 * native: Tab into a list, Space toggles a row. The four buttons between the
 * lists move the checked rows (`>`, `<`) or every available row (`>>`, `<<`)
 * and are disabled when there is nothing to move. Double click also moves one
 * row. A polite status line announces each move. Each list has a "select all"
 * checkbox (indeterminate when partial) that respects the filter.
 *
 * Usage: `items` is the full set; `value` is the ids on the right, in the
 * order they were moved, controlled or uncontrolled. `searchable` adds a
 * filter per list. Use it for permission or column assignment where order
 * matters little and both sides must stay visible; use a multi-select for a
 * short list and `CheckboxGroup` for a handful of options.
 *
 * Don't: don't pass ids in `value` that are not in `items`, they are ignored
 * but kept out of the result. Don't give it more than a few hundred items, rows
 * are not virtualized. Lynn-designed, not yet validated against
 * product designs.
 */
export function TransferList(props) {
    const { items, value, defaultValue = [], onChange, sourceTitle = 'Available', targetTitle = 'Selected', searchable = false, listHeight = 220, disabled = false, className, style, } = props;
    const uid = useId();
    const [chosen, setChosen] = useControllable(value, defaultValue, onChange);
    const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
    const target = useMemo(() => chosen.filter((id) => byId.has(id)), [chosen, byId]);
    const targetSet = useMemo(() => new Set(target), [target]);
    const source = useMemo(() => items.filter((i) => !targetSet.has(i.id)), [items, targetSet]);
    const targetItems = useMemo(() => target.map((id) => byId.get(id)), [target, byId]);
    const [checkedSrc, setCheckedSrc] = useState(new Set());
    const [checkedTgt, setCheckedTgt] = useState(new Set());
    const [status, setStatus] = useState('');
    // Drop checks for rows that moved or vanished.
    useEffect(() => {
        setCheckedSrc((c) => new Set([...c].filter((id) => source.some((i) => i.id === id))));
        setCheckedTgt((c) => new Set([...c].filter((id) => targetSet.has(id))));
    }, [source, targetSet]);
    const move = (ids, toTarget) => {
        if (!ids.length)
            return;
        const next = toTarget ? [...target, ...ids] : target.filter((id) => !ids.includes(id));
        setChosen(next);
        setStatus(`${ids.length} ${ids.length === 1 ? 'item' : 'items'} moved to ${toTarget ? targetTitle : sourceTitle}`);
    };
    const enabled = (list) => list.filter((i) => !i.disabled).map((i) => i.id);
    const srcChecked = [...checkedSrc];
    const tgtChecked = [...checkedTgt];
    const list = (title, rows, checked, setChecked, side) => (_jsx(TransferPane, { id: `${uid}-${side}`, title: title, rows: rows, checked: checked, setChecked: setChecked, searchable: searchable, height: listHeight, disabled: disabled, onMoveOne: (id) => move([id], side === 'src') }, side));
    const btn = (label, icon, onClick, off) => (_jsx("button", { type: "button", className: "lynn-transfer-btn", "aria-label": label, title: label, disabled: disabled || off, onClick: onClick, children: icon }));
    return (_jsxs("div", { className: ['lynn-transfer', className].filter(Boolean).join(' '), style: style, role: "group", "aria-label": props['aria-label'] ?? 'Transfer list', children: [list(sourceTitle, source, checkedSrc, setCheckedSrc, 'src'), _jsxs("div", { className: "lynn-transfer-actions", children: [btn(`Move all to ${targetTitle}`, _jsx(ChevronsRightIcon, { size: 16 }), () => move(enabled(source), true), !enabled(source).length), btn(`Move checked to ${targetTitle}`, _jsx(ChevronRightIcon, { size: 16 }), () => move(srcChecked, true), !srcChecked.length), btn(`Move checked to ${sourceTitle}`, _jsx(ChevronLeftIcon, { size: 16 }), () => move(tgtChecked, false), !tgtChecked.length), btn(`Move all to ${sourceTitle}`, _jsx(ChevronsLeftIcon, { size: 16 }), () => move(enabled(targetItems), false), !enabled(targetItems).length)] }), list(targetTitle, targetItems, checkedTgt, setCheckedTgt, 'tgt'), _jsx("p", { className: "lynn-visually-hidden", role: "status", "aria-live": "polite", children: status })] }));
}
function TransferPane(p) {
    const { id, title, rows, checked, setChecked, searchable, height, disabled, onMoveOne } = p;
    const [query, setQuery] = useState('');
    const allRef = useRef(null);
    const visible = useMemo(() => rows.filter((r) => r.label.toLowerCase().includes(query.trim().toLowerCase())), [rows, query]);
    const selectable = visible.filter((r) => !r.disabled);
    const nChecked = selectable.filter((r) => checked.has(r.id)).length;
    const all = selectable.length > 0 && nChecked === selectable.length;
    useEffect(() => {
        if (allRef.current)
            allRef.current.indeterminate = nChecked > 0 && !all;
    }, [nChecked, all]);
    return (_jsxs("section", { className: "lynn-transfer-pane", "aria-labelledby": `${id}-h`, children: [_jsxs("header", { className: "lynn-transfer-head", children: [_jsxs("label", { className: "lynn-transfer-all", children: [_jsx("input", { ref: allRef, type: "checkbox", className: "lynn-transfer-check", checked: all, disabled: disabled || selectable.length === 0, "aria-label": `Select all in ${title}`, onChange: (event) => {
                                    const next = new Set(checked);
                                    selectable.forEach((r) => (event.target.checked ? next.add(r.id) : next.delete(r.id)));
                                    setChecked(next);
                                } }), _jsx("span", { className: "lynn-transfer-title", id: `${id}-h`, children: title })] }), _jsx("span", { className: "lynn-transfer-count", children: checked.size ? `${checked.size}/${rows.length}` : rows.length })] }), searchable ? (_jsxs("div", { className: "lynn-transfer-search", children: [_jsx(SearchIcon, { size: 14 }), _jsx("input", { type: "search", className: "lynn-transfer-search-input", placeholder: "Filter", "aria-label": `Filter ${title}`, value: query, disabled: disabled, onChange: (event) => setQuery(event.target.value) })] })) : null, _jsxs("ul", { className: "lynn-transfer-list", style: { height }, "aria-label": title, children: [visible.length === 0 ? (_jsx("li", { className: "lynn-transfer-empty", children: rows.length === 0 ? 'Nothing here' : 'No matches' })) : null, visible.map((r) => (_jsx("li", { className: "lynn-transfer-row", onDoubleClick: () => !disabled && !r.disabled && onMoveOne(r.id), children: _jsxs("label", { className: r.disabled ? 'lynn-transfer-item lynn-transfer-item-disabled' : 'lynn-transfer-item', children: [_jsx("input", { type: "checkbox", className: "lynn-transfer-check", checked: checked.has(r.id), disabled: disabled || r.disabled, onChange: (event) => {
                                        const next = new Set(checked);
                                        event.target.checked ? next.add(r.id) : next.delete(r.id);
                                        setChecked(next);
                                    } }), _jsx("span", { children: r.label })] }) }, r.id)))] })] }));
}
