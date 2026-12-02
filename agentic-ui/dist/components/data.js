import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef } from 'react';
import { Icon, SRC, cx } from './internal.js';
/**
 * A small numeric pill.
 *
 * Usage: next to a bell, a filter chip or a tab; hide it when the count is 0 unless zero is meaningful.
 *
 * Don't: put sentences in it or use it as a status (use `StatusTag`).
 */
export function CountBadge({ count, max = 99, tone = 'neutral', label, className, style }) {
    return (_jsxs("span", { ...SRC, className: cx('ag-count', `ag-count--${tone}`, className), style: style, children: [_jsx("span", { "aria-hidden": "true", children: count > max ? `${max}+` : count }), _jsxs("span", { className: "ag-sr-only", children: [count, " ", label ?? ''] })] }));
}
/**
 * A tinted status tag.
 *
 * Usage: one or two words describing state ("On track", "At risk", "Needs review").
 *
 * Don't: rely on color alone, or use `ai` for anything the AI did not generate.
 */
export function StatusTag({ status, children, className, style }) {
    return (_jsxs("span", { ...SRC, className: cx('ag-status', `ag-status--${status}`, className), style: style, children: [_jsx("span", { className: "ag-status__dot", "aria-hidden": "true" }), children] }));
}
/**
 * A segmented single-choice toggle (Topics / Categories, Briefing / Full view).
 *
 * Usage: switches how the same data is shown; arrow keys move the selection.
 *
 * Don't: use it for navigation between pages (use `PageTabs`) or for more than four options.
 */
export function SegmentedToggle({ options, value, onChange, ariaLabel, className, style }) {
    const move = (e, i) => {
        const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (next === null)
            return;
        e.preventDefault();
        const o = options[(next + options.length) % options.length];
        onChange(o.value);
        e.currentTarget.parentElement?.children[(next + options.length) % options.length]?.focus();
    };
    return (_jsx("div", { ...SRC, className: cx('ag-segmented', className), style: style, role: "radiogroup", "aria-label": ariaLabel, children: options.map((o, i) => (_jsx("button", { type: "button", role: "radio", "aria-checked": o.value === value, tabIndex: o.value === value ? 0 : -1, className: cx('ag-segmented__item', o.value === value && 'is-selected'), onClick: () => onChange(o.value), onKeyDown: (e) => move(e, i), children: o.label }, o.value))) }));
}
/**
 * Underlined page-level tabs (Overview, Goals, Scorecard).
 *
 * Usage: switch between peer views of one page; render the active panel yourself and give it `role="tabpanel"`.
 *
 * Don't: use for persona switching (use `PersonaTabs`) or for a two-way view toggle (use `SegmentedToggle`).
 */
export function PageTabs({ tabs, value, onChange, ariaLabel, className, style }) {
    const ref = useRef(null);
    const onKey = (e, i) => {
        const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
        if (n === null)
            return;
        e.preventDefault();
        const idx = (n + tabs.length) % tabs.length;
        onChange(tabs[idx].id);
        ref.current?.children[idx]?.focus();
    };
    return (_jsx("div", { ...SRC, ref: ref, className: cx('ag-pagetabs', className), style: style, role: "tablist", "aria-label": ariaLabel, children: tabs.map((t, i) => (_jsxs("button", { type: "button", role: "tab", "aria-selected": t.id === value, tabIndex: t.id === value ? 0 : -1, className: cx('ag-pagetabs__tab', t.id === value && 'is-selected'), onClick: () => onChange(t.id), onKeyDown: (e) => onKey(e, i), children: [t.label, t.count !== undefined ? _jsx(CountBadge, { count: t.count }) : null] }, t.id))) }));
}
/**
 * A dashed empty-state container.
 *
 * Usage: when a list or view has nothing yet; always offer the next step in `action`.
 *
 * Don't: use it for errors or "the agent could not" states: those are labeled gaps with no design yet.
 */
export function EmptyState({ icon = 'chat', title, description, action, className, style }) {
    return (_jsxs("div", { ...SRC, className: cx('ag-empty', className), style: style, children: [_jsx("span", { className: "ag-empty__icon", children: _jsx(Icon, { name: icon, size: 20 }) }), _jsx("p", { className: "ag-empty__title", children: title }), description ? _jsx("p", { className: "ag-empty__desc", children: description }) : null, action ? _jsx("div", { className: "ag-empty__action", children: action }) : null] }));
}
/**
 * A row of filter chips plus an "Add filter" button.
 *
 * Usage: the caller owns each filter's menu; the bar only reports clicks.
 *
 * Don't: use it to filter an `AttentionFeed` by category (that has its own count chips).
 */
export function FilterBar({ filters, onFilterClick, onAddFilter, addLabel = 'Add filter', className, style }) {
    return (_jsxs("div", { ...SRC, className: cx('ag-filterbar', className), style: style, role: "group", "aria-label": "Filters", children: [filters.map((f) => (_jsxs("button", { type: "button", className: "ag-filterbar__chip", onClick: () => onFilterClick?.(f.id), children: [_jsx("span", { className: "ag-filterbar__name", children: f.label }), f.value ? _jsx("span", { className: "ag-filterbar__value", children: f.value }) : null, _jsx(Icon, { name: "chevron-down", size: 14 })] }, f.id))), onAddFilter ? (_jsxs("button", { type: "button", className: "ag-filterbar__add", onClick: onAddFilter, children: [_jsx(Icon, { name: "plus", size: 14 }), addLabel] })) : null] }));
}
