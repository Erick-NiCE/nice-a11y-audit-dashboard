import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge } from '../Badge/Badge.js';
import { Button } from '../Button/Button.js';
/**
 * `lynn/ai/recommended-action-card`
 *
 * A recommendation with its value chip and one primary action.
 *
 * Usage: inside `AiBriefingCard`, or alone on an opportunities page. One
 * clear action only. When the action changes data, route `onAction` through
 * `ApprovalGate` so a person confirms it.
 *
 * Don't: let the button perform a consequential action by itself. The card
 * reports `onAction` and nothing more; the gate is `ApprovalGate`.
 */
export function RecommendedActionCard(props) {
    const { title, body, value, actionLabel, onAction, className, style } = props;
    const classes = ['lynn-ai-reco', className].filter(Boolean).join(' ');
    return (_jsxs("article", { className: classes, style: style, children: [_jsxs("div", { className: "lynn-ai-reco-main", children: [_jsx("h4", { className: "lynn-ai-reco-title", children: title }), body ? _jsx("p", { className: "lynn-ai-reco-body", children: body }) : null, value ? (_jsx(Badge, { tone: "emerald", bordered: true, children: value })) : null] }), _jsx(Button, { variant: "primary", magnetic: false, onClick: onAction, className: "lynn-ai-reco-action", children: actionLabel })] }));
}
