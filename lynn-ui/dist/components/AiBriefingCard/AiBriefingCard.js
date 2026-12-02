import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { AiLabel } from '../AiLabel/AiLabel.js';
import { AiIconAlert, AiIconCheck, AiIconChevronDown, AiIconChevronUp, AiIconRefresh } from '../AiLabel/aiIcons.js';
import { RecommendedActionCard } from '../RecommendedActionCard/RecommendedActionCard.js';
/**
 * `lynn/ai/briefing-card`
 *
 * The AI briefing: label, narrative, stat chips and recommended actions on the
 * AI gradient surface.
 *
 * Usage: top of Home, Opportunities and Analyze. It is the one place the
 * gradient surface is used on a page. Put a `StreamingText` in `narrative`
 * while it generates, and always fill `sourcesNote`.
 *
 * Don't: use the gradient surface on generic cards, or show a briefing with
 * no way to see where it came from.
 */
export function AiBriefingCard(props) {
    const { label = 'AI briefing', narrative, stats, actions, onRefresh, defaultCollapsed = false, refreshing = false, sourcesNote, className, style, } = props;
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    const bodyId = useId();
    const classes = ['lynn-ai-briefing', 'lynn-ai-surface', className].filter(Boolean).join(' ');
    return (_jsxs("section", { className: classes, style: style, "aria-label": label, "aria-busy": refreshing, children: [_jsxs("header", { className: "lynn-ai-briefing-head", children: [_jsx(AiLabel, { shimmer: refreshing, children: label }), _jsxs("span", { className: "lynn-ai-briefing-tools", children: [onRefresh ? (_jsx("button", { type: "button", className: "lynn-ai-iconbtn", "aria-label": "Refresh briefing", onClick: onRefresh, disabled: refreshing, children: _jsx(AiIconRefresh, {}) })) : null, _jsx("button", { type: "button", className: "lynn-ai-iconbtn", "aria-label": collapsed ? 'Expand briefing' : 'Collapse briefing', "aria-expanded": !collapsed, "aria-controls": bodyId, onClick: () => setCollapsed((c) => !c), children: collapsed ? _jsx(AiIconChevronDown, {}) : _jsx(AiIconChevronUp, {}) })] })] }), _jsxs("div", { id: bodyId, className: "lynn-ai-briefing-body", hidden: collapsed, "aria-live": "polite", children: [_jsx("div", { className: "lynn-ai-briefing-narrative", children: narrative }), stats && stats.length > 0 ? (_jsx("ul", { className: "lynn-ai-briefing-stats", children: stats.map((s) => (_jsxs("li", { className: `lynn-ai-stat lynn-ai-stat-${s.tone ?? 'neutral'}`, children: [s.tone === 'critical' ? _jsx(AiIconAlert, { size: 12 }) : null, s.tone === 'success' ? _jsx(AiIconCheck, { size: 12 }) : null, _jsx("strong", { children: s.value }), " ", s.label, s.tone === 'critical' ? _jsx("span", { className: "lynn-visually-hidden", children: " (needs attention)" }) : null, s.tone === 'success' ? _jsx("span", { className: "lynn-visually-hidden", children: " (on track)" }) : null] }, s.label))) })) : null, actions && actions.length > 0 ? (_jsxs("div", { className: "lynn-ai-briefing-actions", children: [_jsx("h3", { className: "lynn-ai-briefing-sub", children: "Recommended actions" }), actions.map((a) => (_jsx(RecommendedActionCard, { ...a }, a.title)))] })) : null, sourcesNote ? _jsx("p", { className: "lynn-ai-briefing-sources", children: sourcesNote }) : null] })] }));
}
