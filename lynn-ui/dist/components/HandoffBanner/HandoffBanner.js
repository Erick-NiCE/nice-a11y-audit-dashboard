import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Avatar } from '../Avatar/Avatar.js';
import { Button } from '../Button/Button.js';
import { AiIconArrowRight, AiIconRobot } from '../AiLabel/aiIcons.js';
function initialsOf(name) {
    if (!name)
        return '?';
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join('');
}
/**
 * `lynn/ai/handoff-banner`
 *
 * A banner for passing a conversation between an agent and a person. It
 * shows who is handing to whom and the current step: requested, waiting,
 * connected. Lynn-designed, not yet validated against product designs:
 * Agentic has no design for handoff.
 *
 * The text always names the state and both sides, so nothing depends on the
 * avatars or the arrow. It is a polite `role="status"` region so a change
 * from "waiting" to "connected" is announced.
 *
 * Usage: put it at the top of the conversation while a handoff is in flight.
 * Move `status` forward from your own state; use `reason` to say why.
 *
 * Don't: hand off silently, or use it for a plain notification (use `Alert`).
 */
export function HandoffBanner(props) {
    const { direction = 'agent-to-human', status = 'requested', personName, personInitials, reason, actionLabel, onAction, onCancel, className, style, } = props;
    const toHuman = direction === 'agent-to-human';
    const who = personName ?? 'a person';
    let heading;
    if (toHuman) {
        heading =
            status === 'requested'
                ? `The agent wants to hand this to ${who}`
                : status === 'waiting'
                    ? `Waiting for ${who} to join`
                    : `${personName ?? 'A person'} has joined`;
    }
    else {
        heading =
            status === 'requested'
                ? `${personName ?? 'A person'} wants to hand this back to the agent`
                : status === 'waiting'
                    ? 'Passing back to the agent'
                    : 'The agent is back on this conversation';
    }
    const classes = ['lynn-ai-handoff', 'lynn-ai-panel', `lynn-ai-handoff-${status}`, className]
        .filter(Boolean)
        .join(' ');
    const agent = (_jsx("span", { className: "lynn-ai-handoff-agent", role: "img", "aria-label": "Agent", children: _jsx(AiIconRobot, { size: 16 }) }));
    const person = (_jsx(Avatar, { initials: personInitials ?? initialsOf(personName), size: "lg", gradient: true, ariaLabel: personName ?? 'Person' }));
    return (_jsxs("div", { className: classes, style: style, role: "status", children: [_jsxs("span", { className: "lynn-ai-handoff-parties", children: [toHuman ? agent : person, _jsx("span", { className: "lynn-ai-handoff-arrow", "aria-hidden": "true", children: _jsx(AiIconArrowRight, { size: 16 }) }), toHuman ? person : agent] }), _jsxs("div", { className: "lynn-ai-handoff-text", children: [_jsx("strong", { className: "lynn-ai-handoff-title", children: heading }), reason ? _jsx("span", { className: "lynn-ai-handoff-reason", children: reason }) : null] }), _jsxs("div", { className: "lynn-ai-handoff-actions", children: [status === 'requested' && actionLabel ? (_jsx(Button, { variant: "primary", magnetic: false, onClick: onAction, className: "lynn-ai-handoff-btn", children: actionLabel })) : null, status !== 'connected' && onCancel ? (_jsx(Button, { variant: "secondary", onClick: onCancel, className: "lynn-ai-handoff-btn", children: "Cancel" })) : null] })] }));
}
