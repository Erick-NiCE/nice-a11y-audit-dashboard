import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { AiIconAlert, AiIconChevronDown, AiIconChevronRight } from '../AiLabel/aiIcons.js';
import { Button } from '../Button/Button.js';
const DEFAULT_TITLE = {
    failed: 'The agent could not finish this',
    refused: 'The agent will not do this',
    blocked: 'The agent does not have access',
    timeout: 'This took too long',
};
/**
 * `lynn/ai/agent-error`
 *
 * A failure or refusal in an AI surface: what happened, what it means, and
 * what to do. Lynn-designed, not yet validated against product designs:
 * `EmptyState` is for empty data, not failure.
 *
 * It is `role="alert"`, so it is announced as soon as it appears. The kind
 * is a word in the heading and an icon, never color alone, and technical
 * detail sits behind a real disclosure button.
 *
 * Usage: in place of the answer where the answer would have been. Say what
 * the person can do; offer retry for `failed` and `timeout`, and a route to a
 * human for `refused` and `blocked`.
 *
 * Don't: show a raw stack trace as the message (use `details`), blame the
 * person, or offer retry on a refusal: the same request will be refused again.
 */
export function AgentError(props) {
    const { kind = 'failed', title, children, details, retryLabel, onRetry, secondaryLabel, onSecondary, className, style, } = props;
    const [open, setOpen] = useState(false);
    const detailsId = useId();
    const classes = ['lynn-ai-error', 'lynn-ai-panel', `lynn-ai-error-${kind}`, className]
        .filter(Boolean)
        .join(' ');
    const canRetry = retryLabel && kind !== 'refused';
    return (_jsxs("div", { className: classes, style: style, role: "alert", children: [_jsx("span", { className: "lynn-ai-error-icon", "aria-hidden": "true", children: _jsx(AiIconAlert, { size: 20 }) }), _jsxs("div", { className: "lynn-ai-error-main", children: [_jsx("h4", { className: "lynn-ai-error-title", children: title ?? DEFAULT_TITLE[kind] }), children ? _jsx("div", { className: "lynn-ai-error-body", children: children }) : null, details ? (_jsxs(_Fragment, { children: [_jsxs("button", { type: "button", className: "lynn-ai-toggle lynn-ai-error-toggle", "aria-expanded": open, "aria-controls": detailsId, onClick: () => setOpen((o) => !o), children: [open ? _jsx(AiIconChevronDown, { size: 14 }) : _jsx(AiIconChevronRight, { size: 14 }), "Details"] }), _jsx("pre", { id: detailsId, className: "lynn-ai-mono", hidden: !open, children: details })] })) : null, canRetry || (secondaryLabel && onSecondary) ? (_jsxs("div", { className: "lynn-ai-error-actions", children: [canRetry ? (_jsx(Button, { variant: "primary", magnetic: false, onClick: onRetry, className: "lynn-ai-error-btn", children: retryLabel })) : null, secondaryLabel && onSecondary ? (_jsx(Button, { variant: "secondary", onClick: onSecondary, className: "lynn-ai-error-btn", children: secondaryLabel })) : null] })) : null] })] }));
}
