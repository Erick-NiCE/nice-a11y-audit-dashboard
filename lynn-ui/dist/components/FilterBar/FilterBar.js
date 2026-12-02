import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Dropdown } from '../Dropdown/Dropdown.js';
import { SearchInput } from '../SearchInput/SearchInput.js';
import { ShellIcon } from '../AppShell/shellIcons.js';
/**
 * A row of filter controls with removable chips for what is applied, a clear
 * action and a live result count.
 *
 * Lynn-designed from the Agentic `FilterBar` and Lyra's filtering patterns,
 * not yet validated against product designs. It composes `Dropdown` and
 * `SearchInput`, so each control is keyboard-operable; applied filters appear
 * as chips with their own remove buttons, and the count sits in an `aria-live`
 * region.
 *
 * Usage: keep selected values in state, feed `filters` and `onFilterChange`,
 * and let the same state filter the data under the bar. Show `resultCount` so
 * readers learn what the filters did.
 *
 * Don't: don't hold more than five or six filters in the row (move the rest
 * into a panel), and don't mutate the data in `onFilterChange` without also
 * updating `value`s: the bar is controlled and will not reflect a choice you
 * did not store.
 */
export function FilterBar(props) {
    const { filters, onFilterChange, search, onSearchChange, searchPlaceholder = 'Search', onClear, resultCount, children, ariaLabel = 'Filters', className, style, } = props;
    const applied = filters.filter((f) => f.value != null);
    const hasAny = applied.length > 0 || !!search;
    const clearAll = () => {
        if (onClear)
            onClear();
        else
            applied.forEach((f) => onFilterChange(f.id, null));
        if (search)
            onSearchChange?.('');
    };
    const classes = ['lynn-filterbar', className].filter(Boolean).join(' ');
    return (_jsxs("div", { className: classes, style: style, role: "group", "aria-label": ariaLabel, children: [_jsxs("div", { className: "lynn-filterbar-row", children: [onSearchChange ? (_jsx(SearchInput, { value: search ?? '', onChange: onSearchChange, placeholder: searchPlaceholder, ariaLabel: searchPlaceholder, className: "lynn-filterbar-search" })) : null, filters.map((f) => (_jsx(Dropdown, { className: "lynn-filterbar-dd", value: f.value, options: f.options, placeholder: f.label, ariaLabel: f.label, onChange: (v) => onFilterChange(f.id, v) }, f.id))), children] }), hasAny || resultCount != null ? (_jsxs("div", { className: "lynn-filterbar-applied", children: [applied.map((f) => {
                        const opt = f.options.find((o) => o.value === f.value);
                        return (_jsxs("span", { className: "lynn-filterbar-chip", children: [_jsxs("span", { className: "lynn-filterbar-chip-name", children: [f.label, ":"] }), opt?.label ?? f.value, _jsx("button", { type: "button", className: "lynn-filterbar-chip-x", "aria-label": `Remove filter ${f.label}: ${opt?.label ?? f.value}`, onClick: () => onFilterChange(f.id, null), children: _jsx(ShellIcon.Close, { size: 12 }) })] }, f.id));
                    }), hasAny ? (_jsx("button", { type: "button", className: "lynn-filterbar-clear", onClick: clearAll, children: "Clear all" })) : null, resultCount != null ? (_jsxs("span", { className: "lynn-filterbar-count", role: "status", "aria-live": "polite", children: [resultCount.toLocaleString(), " ", resultCount === 1 ? 'result' : 'results'] })) : null] })) : null] }));
}
