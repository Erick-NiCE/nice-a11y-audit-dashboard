import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Icon, SRC, cx } from './internal.js';
import { CountBadge } from './data.js';
import { ShimmerText } from './motion.js';
/**
 * The sparkle plus purple-tinted caps label that marks AI-generated content.
 *
 * Usage: on every AI-generated card, message and recommendation, before the content.
 *
 * Don't: use it on content a person wrote, and do not drop it to save space.
 */
export function AiLabel({ children = 'AI', className, style }) {
    return (_jsxs("span", { ...SRC, className: cx('ag-ailabel', className), style: style, children: [_jsx(Icon, { name: "sparkle", size: 14 }), _jsx("span", { children: children })] }));
}
/**
 * A recommendation with its value chip and one primary action.
 *
 * Usage: inside `AiBriefingCard` or on its own on an Opportunities page; one clear action only.
 *
 * Don't: let it perform the action without a person choosing it: an approval gate is a labeled gap, so the button only reports `onAction`.
 */
export function RecommendedActionCard({ title, body, value, actionLabel, onAction, className, style }) {
    return (_jsxs("article", { ...SRC, className: cx('ag-reco', className), style: style, children: [_jsxs("div", { className: "ag-reco__main", children: [_jsx("h4", { className: "ag-reco__title", children: title }), body ? _jsx("p", { className: "ag-reco__body", children: body }) : null, value ? _jsx("span", { className: "ag-reco__value", children: value }) : null] }), _jsx("button", { type: "button", className: "ag-btn ag-btn--primary", onClick: onAction, children: actionLabel })] }));
}
/**
 * The AI briefing: label, narrative, stat chips and recommended actions on the AI gradient.
 *
 * Usage: top of Home, Opportunities and Analyze; it is the one place the AI gradient surface is used on a page.
 *
 * Don't: use the gradient on generic cards, or show the briefing without a way to see where it came from (`sourcesNote`).
 */
export function AiBriefingCard({ label = 'AI briefing', narrative, stats, actions, onRefresh, defaultCollapsed = false, refreshing = false, sourcesNote, className, style }) {
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    return (_jsxs("section", { ...SRC, className: cx('ag-briefing', className), style: style, "aria-label": label, "aria-busy": refreshing, children: [_jsxs("header", { className: "ag-briefing__head", children: [_jsxs("span", { className: "ag-ailabel", children: [_jsx(Icon, { name: "sparkle", size: 14 }), refreshing ? _jsx(ShimmerText, { children: label }) : _jsx("span", { children: label })] }), _jsxs("span", { className: "ag-briefing__tools", children: [onRefresh ? (_jsx("button", { type: "button", className: "ag-iconbtn", "aria-label": "Refresh briefing", onClick: onRefresh, children: _jsx(Icon, { name: "refresh" }) })) : null, _jsx("button", { type: "button", className: "ag-iconbtn", "aria-label": collapsed ? 'Expand briefing' : 'Collapse briefing', "aria-expanded": !collapsed, onClick: () => setCollapsed((c) => !c), children: _jsx(Icon, { name: collapsed ? 'chevron-down' : 'chevron-up' }) })] })] }), !collapsed ? (_jsxs("div", { className: "ag-briefing__body", "aria-live": "polite", children: [_jsx("div", { className: "ag-briefing__narrative", children: narrative }), stats && stats.length ? (_jsx("ul", { className: "ag-briefing__stats", children: stats.map((s) => (_jsxs("li", { className: cx('ag-chipstat', s.tone && `ag-chipstat--${s.tone}`), children: [_jsx("span", { className: "ag-chipstat__value", children: s.value }), " ", s.label] }, s.label))) })) : null, actions && actions.length ? (_jsxs("div", { className: "ag-briefing__actions", children: [_jsx("h3", { className: "ag-briefing__sub", children: "Recommended actions" }), actions.map((a) => _jsx(RecommendedActionCard, { ...a }, a.title))] })) : null, sourcesNote ? _jsx("p", { className: "ag-briefing__sources", children: sourcesNote }) : null] })) : null] }));
}
const CAT_LABEL = { signal: 'Signal', automate: 'Automate', improve: 'Improve', knowledge: 'Knowledge' };
/**
 * One row of the attention feed: category tag, a sentence and an action.
 *
 * Usage: inside `AttentionFeed`; keep the sentence to one line of meaning.
 *
 * Don't: add more than one action per item or invent categories beyond the four.
 */
export function AttentionItem({ category, children, actionLabel, onAction, className, style }) {
    return (_jsxs("li", { ...SRC, className: cx('ag-attn', className), style: style, "data-category": category, children: [_jsx("span", { className: cx('ag-attn__tag', `ag-attn__tag--${category}`), children: CAT_LABEL[category] }), _jsx("span", { className: "ag-attn__text", children: children }), _jsx("button", { type: "button", className: "ag-btn ag-btn--ghost", onClick: onAction, children: actionLabel })] }));
}
/**
 * The attention feed: a heading, count filter chips and a list of `AttentionItem`s.
 *
 * Usage: the caller filters the children by `activeFilter`; wrap newly added items in `Reveal`.
 *
 * Don't: put anything but `AttentionItem` in the list.
 */
export function AttentionFeed({ title, filters, activeFilter, onFilterChange, children, className, style }) {
    return (_jsxs("section", { ...SRC, className: cx('ag-feed', className), style: style, "aria-label": title, children: [_jsxs("header", { className: "ag-feed__head", children: [_jsx("h3", { className: "ag-feed__title", children: title }), _jsx("div", { className: "ag-feed__filters", role: "group", "aria-label": "Filter by category", children: filters.map((f) => (_jsxs("button", { type: "button", className: cx('ag-feed__chip', f.id === activeFilter && 'is-active'), "aria-pressed": f.id === activeFilter, onClick: () => onFilterChange(f.id), children: [f.label, " ", _jsx(CountBadge, { count: f.count })] }, f.id))) })] }), _jsx("ul", { className: "ag-feed__list", children: children })] }));
}
/**
 * A KPI tile with value, delta, scope, period and an optional status tint.
 *
 * Usage: Home dashboards; the tint is a secondary cue, the delta text and `StatusTag`-style words carry the meaning.
 *
 * Don't: use the tint alone to say good or bad, or show a value without its scope and period.
 */
export function KpiTile({ label, value, delta, deltaTone = 'neutral', scope, period, status = 'neutral', onEdit, onRemove, className, style }) {
    return (_jsxs("article", { ...SRC, className: cx('ag-kpi', `ag-kpi--${status}`, className), style: style, children: [_jsxs("header", { className: "ag-kpi__head", children: [_jsx("h4", { className: "ag-kpi__label", children: label }), _jsxs("span", { className: "ag-kpi__tools", children: [onEdit ? _jsx("button", { type: "button", className: "ag-iconbtn", "aria-label": `Edit ${label}`, onClick: onEdit, children: _jsx(Icon, { name: "edit", size: 14 }) }) : null, onRemove ? _jsx("button", { type: "button", className: "ag-iconbtn", "aria-label": `Remove ${label}`, onClick: onRemove, children: _jsx(Icon, { name: "close", size: 14 }) }) : null] })] }), _jsx("p", { className: "ag-kpi__value", children: value }), delta ? (_jsxs("p", { className: cx('ag-kpi__delta', `ag-kpi__delta--${deltaTone}`), children: [delta, _jsxs("span", { className: "ag-sr-only", children: [" ", deltaTone === 'good' ? '(improving)' : deltaTone === 'bad' ? '(worsening)' : ''] })] })) : null, scope || period ? _jsx("p", { className: "ag-kpi__meta", children: [scope, period].filter(Boolean).join(' · ') }) : null] }));
}
/**
 * A pill suggesting a question to ask, with a sparkle dot.
 *
 * Usage: under the Ask bar and as follow-ups; the text is exactly what will be asked.
 *
 * Don't: use it as a navigation link or a filter (use the chips of `AttentionFeed` or `FilterBar`).
 */
export function SuggestionChip({ children, onClick, className, style }) {
    return (_jsxs("button", { ...SRC, type: "button", className: cx('ag-suggest', className), style: style, onClick: onClick, children: [_jsx("span", { className: "ag-suggest__dot", "aria-hidden": "true" }), children] }));
}
