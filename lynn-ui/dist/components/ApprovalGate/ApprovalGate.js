import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef } from 'react';
import { AiIconShield } from '../AiLabel/aiIcons.js';
import { Badge } from '../Badge/Badge.js';
import { Button } from '../Button/Button.js';
const RISK = {
    low: { label: 'Low risk', tone: 'emerald' },
    medium: { label: 'Medium risk', tone: 'blue' },
    high: { label: 'High risk', tone: 'coral' },
};
/**
 * `lynn/ai/approval-gate`
 *
 * A human confirms an agent action before it runs. Lynn-designed, not yet
 * validated against product designs: Agentic names this gap and has no design
 * for it.
 *
 * It never confirms by itself. There is no timeout, no default action and
 * nothing is pre-focused: the person must press Approve or Reject, both real
 * buttons reachable by Tab. The outcome is announced in a live region.
 *
 * Usage: put it in the conversation at the exact point the agent pauses. List
 * the real parameters in `details`, set `risk` honestly, and keep `status` in
 * your state: switch it to `approved` or `rejected` from the callbacks, and
 * use `busy` while the approved action runs.
 *
 * Don't: auto-approve on a timer or on Enter anywhere else on the page, hide
 * the parameters behind a summary, or use it for a low-stakes action the agent
 * could simply do and offer `UndoBar` for.
 */
export function ApprovalGate(props) {
    const { title, description, details, risk, status = 'pending', onApprove, onReject, approveLabel = 'Approve', rejectLabel = 'Reject', busy = false, className, style, } = props;
    const titleId = useId();
    const rootRef = useRef(null);
    const outcomeRef = useRef(null);
    const prev = useRef(status);
    // When the person resolves the gate, the button they were on unmounts. Hand
    // focus to the outcome line so keyboard and screen reader users are not
    // dropped back to the top of the page.
    useEffect(() => {
        if (prev.current === 'pending' && status !== 'pending') {
            const active = document.activeElement;
            if (!active || active === document.body || rootRef.current?.contains(active)) {
                outcomeRef.current?.focus();
            }
        }
        prev.current = status;
    }, [status]);
    const classes = [
        'lynn-ai-gate',
        'lynn-ai-panel',
        `lynn-ai-gate-${status}`,
        risk ? `lynn-ai-gate-risk-${risk}` : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');
    return (_jsxs("section", { ref: rootRef, className: classes, style: style, role: "group", "aria-labelledby": titleId, children: [_jsxs("header", { className: "lynn-ai-gate-head", children: [_jsx("span", { className: "lynn-ai-gate-icon", "aria-hidden": "true", children: _jsx(AiIconShield, { size: 18 }) }), _jsxs("div", { className: "lynn-ai-gate-heading", children: [_jsx("span", { className: "lynn-ai-gate-kicker", children: "Needs your approval" }), _jsx("h4", { id: titleId, className: "lynn-ai-gate-title", children: title })] }), risk ? (_jsx(Badge, { tone: RISK[risk].tone, bordered: true, children: RISK[risk].label })) : null] }), description ? _jsx("p", { className: "lynn-ai-gate-desc", children: description }) : null, details && details.length > 0 ? (_jsx("dl", { className: "lynn-ai-gate-details", children: details.map((d) => (_jsxs("div", { className: "lynn-ai-gate-detail", children: [_jsx("dt", { children: d.label }), _jsx("dd", { children: d.value })] }, d.label))) })) : null, status === 'pending' ? (_jsxs("div", { className: "lynn-ai-gate-actions", children: [_jsx(Button, { variant: "primary", magnetic: false, loading: busy, onClick: onApprove, className: "lynn-ai-gate-btn", children: approveLabel }), _jsx(Button, { variant: "secondary", disabled: busy, onClick: onReject, className: "lynn-ai-gate-btn", children: rejectLabel })] })) : null, _jsxs("p", { ref: outcomeRef, tabIndex: -1, className: "lynn-ai-gate-outcome", role: "status", children: [status === 'approved' ? 'Approved. The agent is going ahead.' : null, status === 'rejected' ? 'Rejected. The agent did not run this action.' : null] })] }));
}
