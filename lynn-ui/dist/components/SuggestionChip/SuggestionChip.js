import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * `lynn/ai/suggestion-chip`
 *
 * A pill that suggests a question to ask, with a small gradient dot.
 *
 * Usage: under the `AskBar` and after an answer. Write the text as the person
 * would ask it, because choosing the chip sends that text unchanged.
 *
 * Don't: use it as navigation or as a filter (use `AttentionFeed`'s filter
 * chips for that), and don't let a chip run an action that changes data: it
 * is a question, not a command.
 */
export function SuggestionChip(props) {
    const { children, onClick, disabled = false, className, style } = props;
    const classes = ['lynn-ai-chip', className].filter(Boolean).join(' ');
    return (_jsxs("button", { type: "button", className: classes, style: style, onClick: onClick, disabled: disabled, children: [_jsx("span", { className: "lynn-ai-chip-dot", "aria-hidden": "true" }), _jsx("span", { children: children })] }));
}
