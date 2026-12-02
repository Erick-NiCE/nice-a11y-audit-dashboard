import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { PulseDot } from '../PulseDot/PulseDot.js';
const WORD = {
    available: 'Available',
    busy: 'Working',
    offline: 'Offline',
};
/**
 * `lynn/ai/agent-status`
 *
 * Whether an agent is available, working or offline: a small presence
 * indicator with its name and current task. Lynn-designed, not yet validated
 * against product designs: `PulseDot` alone is a live light, not a presence
 * model.
 *
 * The state is always a visible word (Available, Working, Offline), so the dot
 * is never the only signal. It is a polite `role="status"` region.
 *
 * Usage: next to an agent's name in a header or a list. Pass `task` while it
 * is working.
 *
 * Don't: use it for people's presence, or show `busy` without a `task` when
 * you know what the agent is doing.
 */
export function AgentStatus(props) {
    const { status, name, task, label, className, style } = props;
    const classes = ['lynn-ai-agentstatus', `lynn-ai-agentstatus-${status}`, className]
        .filter(Boolean)
        .join(' ');
    const dot = status === 'busy' ? (_jsx(PulseDot, { tone: "blue", size: 10 })) : status === 'available' ? (_jsx("span", { className: "lynn-ai-agentstatus-dot lynn-ai-agentstatus-dot-on", "aria-hidden": "true" })) : (_jsx("span", { className: "lynn-ai-agentstatus-dot", "aria-hidden": "true" }));
    return (_jsxs("span", { className: classes, style: style, role: "status", children: [_jsx("span", { className: "lynn-ai-agentstatus-mark", children: dot }), _jsxs("span", { className: "lynn-ai-agentstatus-text", children: [name ? _jsx("strong", { className: "lynn-ai-agentstatus-name", children: name }) : null, _jsxs("span", { className: "lynn-ai-agentstatus-state", children: [label ?? WORD[status], status === 'busy' && task ? _jsxs("span", { className: "lynn-ai-agentstatus-task", children: [": ", task] }) : null] })] })] }));
}
