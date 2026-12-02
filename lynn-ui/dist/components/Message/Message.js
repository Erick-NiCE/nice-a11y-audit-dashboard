import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AiLabel } from '../AiLabel/AiLabel.js';
/**
 * `lynn/ai/message`
 *
 * One turn in a conversation. User turns are
 * a bubble of plain text; assistant turns are labeled as AI automatically
 * with `AiLabel`.
 *
 * Usage: render turns in a list (a `ul` or a `div role="log"` that you own)
 * and compose the assistant body from the other ai components.
 *
 * Don't: render an assistant turn without its label, or put a user turn in
 * the assistant style. Both are what tell a reader who wrote what.
 */
export function Message(props) {
    const { role, children, streaming = false, label = 'AI', className, style } = props;
    const classes = ['lynn-ai-msg', `lynn-ai-msg-${role}`, className].filter(Boolean).join(' ');
    return (_jsxs("div", { className: classes, style: style, role: "group", "aria-label": role === 'user' ? 'Your message' : 'Assistant message', "aria-busy": role === 'assistant' && streaming ? true : undefined, children: [role === 'assistant' ? _jsx(AiLabel, { shimmer: streaming, children: label }) : null, _jsx("div", { className: "lynn-ai-msg-body", children: children })] }));
}
