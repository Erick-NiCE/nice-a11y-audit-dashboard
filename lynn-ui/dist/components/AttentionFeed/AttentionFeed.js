import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * `lynn/ai/attention-feed`
 *
 * The attention feed: a heading, count filter chips and a list of
 * `AttentionItem`s. The chips are toggle buttons (`aria-pressed`) and the list
 * is a real `ul`.
 *
 * Usage: filter the children yourself by `activeFilter` and pass only the
 * matching `AttentionItem`s. Give `empty` a sentence for the zero case.
 *
 * Don't: put anything but `AttentionItem` in the list, or use the filter
 * chips for navigation.
 */
export function AttentionFeed(props) {
    const { title, filters, activeFilter, onFilterChange, children, empty, className, style } = props;
    const classes = ['lynn-ai-feed', className].filter(Boolean).join(' ');
    const hasRows = Array.isArray(children) ? children.length > 0 : Boolean(children);
    return (_jsxs("section", { className: classes, style: style, "aria-label": title, children: [_jsxs("header", { className: "lynn-ai-feed-head", children: [_jsx("h3", { className: "lynn-ai-feed-title", children: title }), _jsx("div", { className: "lynn-ai-feed-filters", role: "group", "aria-label": "Filter by category", children: filters.map((f) => (_jsxs("button", { type: "button", className: "lynn-ai-filter", "aria-pressed": f.id === activeFilter, onClick: () => onFilterChange(f.id), children: [f.label, _jsx("span", { className: "lynn-ai-filter-count", children: f.count })] }, f.id))) })] }), hasRows ? (_jsx("ul", { className: "lynn-ai-feed-list", children: children })) : (_jsx("p", { className: "lynn-ai-feed-empty", children: empty ?? 'Nothing needs your attention.' }))] }));
}
