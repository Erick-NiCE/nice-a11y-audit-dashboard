import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * `lynn/ai/source-chips`
 *
 * The provenance row under an answer: "Based on", one chip per dataset, a
 * time range, and a "See more details" link.
 *
 * Usage: under every assistant answer that makes a claim about data. List
 * only what the answer actually used.
 *
 * Don't: leave it out when the answer cites data, or pad it with sources the
 * answer did not use. A provenance row that over-claims is worse than none.
 */
export function SourceChips(props) {
    const { sources, timeRange, onSeeMore, label = 'Based on', className, style, } = props;
    const classes = ['lynn-ai-sources', className].filter(Boolean).join(' ');
    return (_jsxs("div", { className: classes, style: style, children: [_jsx("span", { className: "lynn-ai-sources-lead", children: label }), _jsxs("ul", { className: "lynn-ai-sources-list", children: [sources.map((s) => (_jsx("li", { className: "lynn-ai-sources-chip", children: s.label }, s.id))), timeRange ? (_jsx("li", { className: "lynn-ai-sources-chip lynn-ai-sources-chip-time", children: timeRange })) : null] }), onSeeMore ? (_jsx("button", { type: "button", className: "lynn-ai-link", onClick: onSeeMore, children: "See more details" })) : null] }));
}
