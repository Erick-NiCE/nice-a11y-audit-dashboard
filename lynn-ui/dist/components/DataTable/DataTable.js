import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { IconArrowsSort, IconChevronDown, IconChevronUp } from '../../icons/icons.js';
import { ShellIcon } from '../AppShell/shellIcons.js';
import { FloatingMenu } from './FloatingMenu.js';
/**
 * Comparator: null and undefined sink to the
 * bottom whichever way the column is pointing, strings compare with
 * `localeCompare`, everything else numerically.
 */
function compare(a, b, direction) {
    if (a === null || a === undefined)
        return 1;
    if (b === null || b === undefined)
        return -1;
    const sign = direction === 'asc' ? 1 : -1;
    if (typeof a === 'string' && typeof b === 'string') {
        return sign * a.localeCompare(b);
    }
    return sign * (Number(a) - Number(b));
}
/**
 * A sortable table. The header cycles through three states (unsorted ->
 * ascending -> descending -> unsorted), so a column can always return to the
 * original order; the `⇅` glyph marks an unsorted column.
 *
 * Usage: mark `sortable` only on the columns that are actually worth sorting,
 * since each one turns its header into a button. `renderCell` is the hook for
 * a `Badge` pill or an inline `ProgressBar`, and returning `undefined` from it
 * falls through to the default rendering for that one cell. Pass `ariaLabel`
 * (the `<table>` has no caption) and `emptyText` for the zero-row case; pass
 * `rowKey` as soon as the caller reorders or filters `rows`, because the
 * default key is the index.
 *
 * Additions (covers Lyra's Grid; Lynn-designed, not yet validated against
 * product designs): `density`, `stickyHeader` with
 * `maxHeight`, row `selectable` with a select-all checkbox that goes
 * indeterminate, a `columnMenu` (per-column sort and hide, plus a Columns
 * picker), a `toolbar` row with a live "N selected" state and `bulkActions`,
 * `loading` skeleton rows, and an optional controlled `sort`. Sort and
 * selection changes are announced in a polite live region.
 *
 * Usage (additions): turn on `selectable` only when there is a bulk action to
 * take, pair `stickyHeader` with a `maxHeight`, and give `rowKey` a stable id
 * whenever `selectable` is on, since selection is stored by key.
 *
 * Don't: don't treat `defaultSort` as a controlled prop - it seeds the sort
 * state once on mount, so changing it later does nothing without remounting
 * the table. And don't return `null` from `renderCell` meaning "use the
 * default": only `undefined` falls through, `null` renders a genuinely empty
 * cell.
 */
export function DataTable(props) {
    const { columns, rows, renderCell, defaultSort, rowKey, ariaLabel, emptyText = 'Nothing to show', sort: sortProp, onSortChange, density = 'comfortable', stickyHeader = false, maxHeight, selectable = false, selectedKeys: selectedProp, defaultSelectedKeys, onSelectionChange, rowLabel, columnMenu = false, title, toolbar, bulkActions, loading = false, loadingRows = 5, className, style, } = props;
    const [sortState, setSortState] = useState(defaultSort ?? null);
    const sort = sortProp !== undefined ? sortProp : sortState;
    const applySort = useCallback((next) => {
        if (sortProp === undefined)
            setSortState(next);
        onSortChange?.(next);
    }, [sortProp, onSortChange]);
    const [hidden, setHidden] = useState(() => new Set(columns.filter((c) => c.defaultHidden).map((c) => c.key)));
    const visible = columnMenu ? columns.filter((c) => !hidden.has(c.key)) : columns;
    const keyed = useMemo(() => rows.map((row, index) => ({ row, index, key: rowKey ? rowKey(row, index) : String(index) })), [rows, rowKey]);
    const sorted = useMemo(() => {
        if (sort == null)
            return keyed;
        // Array.prototype.sort is stable, so rows that tie keep their input
        // order.
        return [...keyed].sort((a, b) => compare(a.row[sort.key], b.row[sort.key], sort.direction));
    }, [keyed, sort]);
    // Selection: controlled when `selectedKeys` is given.
    const [selState, setSelState] = useState(defaultSelectedKeys ?? []);
    const selected = selectedProp ?? selState;
    const selectedSet = useMemo(() => new Set(selected), [selected]);
    const setSelected = (keys) => {
        if (selectedProp === undefined)
            setSelState(keys);
        onSelectionChange?.(keys);
    };
    const allKeys = keyed.map((k) => k.key);
    const selectedCount = allKeys.filter((k) => selectedSet.has(k)).length;
    const allChecked = allKeys.length > 0 && selectedCount === allKeys.length;
    const someChecked = selectedCount > 0 && !allChecked;
    const headCheck = useRef(null);
    useEffect(() => {
        if (headCheck.current)
            headCheck.current.indeterminate = someChecked;
    }, [someChecked]);
    const toggleRow = (key) => setSelected(selectedSet.has(key) ? selected.filter((k) => k !== key) : [...selected, key]);
    const toggleAll = () => setSelected(allChecked ? [] : allKeys);
    const cycle = (key) => {
        if (sort == null || sort.key !== key)
            applySort({ key, direction: 'asc' });
        else if (sort.direction === 'asc')
            applySort({ key, direction: 'desc' });
        else
            applySort(null);
    };
    // Column menu state.
    const [menuFor, setMenuFor] = useState(null);
    const menuAnchors = useRef({});
    const columnsBtn = useRef(null);
    const closeMenu = useCallback(() => setMenuFor(null), []);
    const hideColumn = (key) => setHidden((h) => {
        const next = new Set(h);
        next.add(key);
        return next;
    });
    const toggleColumn = (key) => setHidden((h) => {
        const next = new Set(h);
        if (next.has(key))
            next.delete(key);
        else
            next.add(key);
        return next;
    });
    const menuItemsFor = (column) => {
        const items = [];
        if (column.sortable) {
            items.push({ key: 'asc', label: 'Sort ascending', onSelect: () => applySort({ key: column.key, direction: 'asc' }), icon: _jsx(ShellIcon.ArrowUp, { size: 14 }) }, { key: 'desc', label: 'Sort descending', onSelect: () => applySort({ key: column.key, direction: 'desc' }), icon: _jsx(ShellIcon.ArrowDown, { size: 14 }) });
            if (sort?.key === column.key)
                items.push({ key: 'clear', label: 'Clear sort', onSelect: () => applySort(null), icon: _jsx(ShellIcon.Close, { size: 14 }) });
        }
        if (column.hideable !== false && visible.length > 1)
            items.push({ key: 'hide', label: 'Hide column', onSelect: () => hideColumn(column.key) });
        return items;
    };
    const showToolbar = title != null || toolbar != null || bulkActions != null || columnMenu || (selectable && selectedCount > 0);
    const colSpan = visible.length + (selectable ? 1 : 0);
    const announce = (sort ? `Sorted by ${labelText(columns.find((c) => c.key === sort.key)?.label, sort.key)}, ${sort.direction === 'asc' ? 'ascending' : 'descending'}. ` : '') +
        (selectable ? `${selectedCount} of ${allKeys.length} selected.` : '');
    const classes = [
        'lynn-data-table',
        `lynn-data-table-density-${density}`,
        stickyHeader ? 'lynn-data-table-sticky' : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');
    return (_jsxs("div", { className: classes, style: style, children: [showToolbar ? (_jsxs("div", { className: "lynn-data-table-toolbar", children: [selectable && selectedCount > 0 ? (_jsxs("div", { className: "lynn-data-table-selection", children: [_jsxs("span", { className: "lynn-data-table-selcount", children: [selectedCount, " selected"] }), bulkActions, _jsx("button", { type: "button", className: "lynn-data-table-link", onClick: () => setSelected([]), children: "Clear" })] })) : title != null ? (_jsx("div", { className: "lynn-data-table-title", children: title })) : (_jsx("div", {})), _jsxs("div", { className: "lynn-data-table-toolbar-end", children: [toolbar, columnMenu ? (_jsxs(_Fragment, { children: [_jsxs("button", { type: "button", ref: columnsBtn, className: "lynn-data-table-tool", "aria-haspopup": "menu", "aria-expanded": menuFor === '__columns', onClick: () => setMenuFor(menuFor === '__columns' ? null : '__columns'), children: [_jsx(ShellIcon.Columns, {}), "Columns"] }), menuFor === '__columns' ? (_jsx(FloatingMenu, { anchorRef: columnsBtn, label: "Columns", align: "end", onClose: closeMenu, items: columns.map((c) => ({
                                            key: c.key,
                                            label: labelText(c.label, c.key),
                                            checked: !hidden.has(c.key),
                                            keepOpen: true,
                                            disabled: c.hideable === false || (!hidden.has(c.key) && visible.length <= 1),
                                            onSelect: () => toggleColumn(c.key),
                                        })) })) : null] })) : null] })] })) : null, _jsx("div", { className: "lynn-data-table-scroll", style: maxHeight != null ? { maxHeight } : undefined, tabIndex: maxHeight != null ? 0 : undefined, role: maxHeight != null ? 'region' : undefined, "aria-label": maxHeight != null ? ariaLabel ?? 'Table' : undefined, children: _jsxs("table", { className: "lynn-data-table-table", "aria-label": ariaLabel, "aria-busy": loading || undefined, children: [_jsx("thead", { children: _jsxs("tr", { children: [selectable ? (_jsx("th", { scope: "col", className: "lynn-data-table-check", children: _jsx("input", { ref: headCheck, type: "checkbox", className: "lynn-data-table-checkbox", "aria-label": "Select all rows", checked: allChecked, disabled: loading || allKeys.length === 0, onChange: toggleAll }) })) : null, visible.map((column) => {
                                        const active = sort?.key === column.key;
                                        const direction = active ? sort.direction : null;
                                        const items = columnMenu ? menuItemsFor(column) : [];
                                        return (_jsx("th", { style: column.width ? { width: column.width } : undefined, className: [
                                                column.align ? `lynn-data-table-${column.align}` : null,
                                                column.sortable ? 'lynn-data-table-sortable' : null,
                                                direction === 'asc' ? 'lynn-data-table-asc' : null,
                                                direction === 'desc' ? 'lynn-data-table-desc' : null,
                                            ]
                                                .filter(Boolean)
                                                .join(' '), "aria-sort": direction === 'asc'
                                                ? 'ascending'
                                                : direction === 'desc'
                                                    ? 'descending'
                                                    : column.sortable
                                                        ? 'none'
                                                        : undefined, scope: "col", children: _jsxs("span", { className: "lynn-data-table-th", children: [column.sortable ? (_jsxs("button", { type: "button", className: "lynn-data-table-sort-button", onClick: () => cycle(column.key), children: [column.label, _jsx("span", { className: "lynn-data-table-sort-icon", "aria-hidden": "true", children: direction === 'asc' ? (_jsx(IconChevronUp, { size: 12 })) : direction === 'desc' ? (_jsx(IconChevronDown, { size: 12 })) : (_jsx(IconArrowsSort, { size: 12 })) })] })) : (column.label), items.length > 0 ? (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", ref: (el) => {
                                                                    menuAnchors.current[column.key] = el;
                                                                }, className: "lynn-data-table-colmenu", "aria-haspopup": "menu", "aria-expanded": menuFor === column.key, "aria-label": `${labelText(column.label, column.key)} column menu`, onClick: () => setMenuFor(menuFor === column.key ? null : column.key), children: _jsx(ShellIcon.Dots, { size: 14 }) }), menuFor === column.key ? (_jsx(FloatingMenu, { anchorRef: { current: menuAnchors.current[column.key] }, label: `${labelText(column.label, column.key)} column`, onClose: closeMenu, items: items })) : null] })) : null] }) }, column.key));
                                    })] }) }), _jsx("tbody", { children: loading ? (Array.from({ length: loadingRows }, (_, i) => (_jsx("tr", { className: "lynn-data-table-skeleton-row", "aria-hidden": "true", children: Array.from({ length: colSpan }, (_, c) => (_jsx("td", { children: _jsx("span", { className: "lynn-data-table-skeleton", style: { width: `${55 + ((i * 7 + c * 13) % 35)}%` } }) }, c))) }, `sk-${i}`)))) : sorted.length === 0 ? (_jsx("tr", { children: _jsx("td", { className: "lynn-data-table-empty", colSpan: colSpan, children: emptyText }) })) : (sorted.map(({ row, index, key }) => {
                                const isSel = selectable && selectedSet.has(key);
                                return (_jsxs("tr", { className: isSel ? 'lynn-data-table-selected' : undefined, children: [selectable ? (_jsx("td", { className: "lynn-data-table-check", children: _jsx("input", { type: "checkbox", className: "lynn-data-table-checkbox", "aria-label": rowLabel ? rowLabel(row, index) : `Select row ${index + 1}`, checked: isSel, onChange: () => toggleRow(key) }) })) : null, visible.map((column) => {
                                            const custom = renderCell?.(row, column);
                                            const value = row[column.key];
                                            return (_jsx("td", { className: column.align
                                                    ? `lynn-data-table-${column.align}`
                                                    : undefined, children: custom !== undefined
                                                    ? custom
                                                    : value === null || value === undefined
                                                        ? '-'
                                                        : String(value) }, column.key));
                                        })] }, key));
                            })) })] }) }), _jsx("span", { className: "lynn-data-table-live", role: "status", "aria-live": "polite", children: loading ? 'Loading' : announce })] }));
}
function labelText(label, fallback) {
    return typeof label === 'string' || typeof label === 'number' ? String(label) : fallback;
}
