import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from 'react';
import { Icon, SRC, cx } from './internal.js';
import { ShimmerText } from './motion.js';
import { AiLabel, SuggestionChip } from './ai.js';
/**
 * The Ask bar: scope selector, auto-growing textarea and send or stop.
 *
 * Usage: bottom of a conversation or on Home; pair with `SuggestionChip`s. Pressing Enter sends, Shift+Enter adds a line.
 *
 * Don't: leave the textarea without a label (it has one), or enable send with empty text.
 */
export function AskBar({ value, onChange, onSubmit, onStop, streaming = false, scopes, scope, onScopeChange, placeholder = 'Ask anything about your contact center', className, style }) {
    const ref = useRef(null);
    const inputId = useId();
    const canSend = value.trim().length > 0 && !streaming;
    const key = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (canSend)
                onSubmit(value);
        }
    };
    return (_jsxs("form", { ...SRC, className: cx('ag-ask', className), style: style, onSubmit: (e) => { e.preventDefault(); if (canSend)
            onSubmit(value); }, children: [_jsx("label", { className: "ag-sr-only", htmlFor: inputId, children: "Ask" }), _jsx("textarea", { id: inputId, ref: ref, className: "ag-ask__input", rows: 1, value: value, placeholder: placeholder, onChange: (e) => { onChange(e.target.value); const el = e.target; el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 160) + 'px'; }, onKeyDown: key }), _jsxs("div", { className: "ag-ask__row", children: [scopes && scopes.length ? (_jsxs("label", { className: "ag-ask__scope", children: [_jsx("span", { className: "ag-sr-only", children: "Scope" }), _jsx("select", { value: scope, onChange: (e) => onScopeChange?.(e.target.value), children: scopes.map((s) => _jsx("option", { value: s.id, children: s.label }, s.id)) })] })) : _jsx("span", {}), streaming ? (_jsx("button", { type: "button", className: "ag-ask__send ag-ask__send--stop", "aria-label": "Stop generating", onClick: onStop, children: _jsx(Icon, { name: "stop", size: 14 }) })) : (_jsx("button", { type: "submit", className: "ag-ask__send", "aria-label": "Send", disabled: !canSend, children: _jsx(Icon, { name: "send", size: 16 }) }))] })] }));
}
/**
 * One turn in a conversation.
 *
 * Usage: user turns are plain text; assistant turns are labeled as AI automatically.
 *
 * Don't: render an assistant turn without its label, or put a user turn in the assistant style.
 */
export function Message({ role, children, className, style }) {
    return (_jsxs("div", { ...SRC, className: cx('ag-msg', `ag-msg--${role}`, className), style: style, children: [role === 'assistant' ? _jsx(AiLabel, { className: "ag-msg__label", children: "AI" }) : null, _jsx("div", { className: "ag-msg__body", children: children })] }));
}
/**
 * A collapsible "how I got this" section above an answer.
 *
 * Usage: show while the model reasons, collapse by default once the answer is final.
 *
 * Don't: present reasoning as verified fact, or hide it with no way to expand.
 */
export function ReasoningSection({ title = 'Reasoning', streaming = false, defaultOpen = false, children, className, style }) {
    const [open, setOpen] = useState(defaultOpen);
    const shown = open || streaming;
    return (_jsxs("div", { ...SRC, className: cx('ag-reason', className), style: style, children: [_jsxs("button", { type: "button", className: "ag-reason__toggle", "aria-expanded": shown, onClick: () => setOpen((o) => !o), disabled: streaming, children: [_jsx(Icon, { name: shown ? 'chevron-down' : 'chevron-right', size: 14 }), streaming ? _jsx(ShimmerText, { children: "Thinking" }) : _jsx("span", { children: title })] }), shown ? _jsx("div", { className: "ag-reason__body", "aria-live": streaming ? 'polite' : undefined, children: children }) : null] }));
}
// Inline markdown. The demo leaked literal `*outcome*`; italics with single `*` or `_` are parsed here.
const INLINE = /(\*\*[^*\n]+\*\*|\*[^*\s][^*\n]*?\*|_[^_\s][^_\n]*?_|`[^`\n]+`)/g;
function inline(s) {
    return s.split(INLINE).map((part, i) => {
        if (!part)
            return null;
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4)
            return _jsx("strong", { children: part.slice(2, -2) }, i);
        if ((part.startsWith('*') && part.endsWith('*') && part.length > 2) || (part.startsWith('_') && part.endsWith('_') && part.length > 2))
            return _jsx("em", { children: part.slice(1, -1) }, i);
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2)
            return _jsx("code", { children: part.slice(1, -1) }, i);
        return part;
    });
}
/**
 * Streamed markdown text with a caret while tokens arrive.
 *
 * Usage: feed it the growing string; it re-renders as a live region so assistive tech reads new text politely.
 *
 * Don't: pass HTML (it is never injected as HTML) or rely on it for tables or images: only the inline set above and lists render.
 */
export function StreamingText({ text, streaming = false, className, style }) {
    const blocks = text.split(/\n{2,}/);
    return (_jsx("div", { ...SRC, className: cx('ag-stream', streaming && 'is-streaming', className), style: style, "aria-live": streaming ? 'polite' : undefined, "aria-busy": streaming || undefined, children: blocks.map((b, i) => {
            const lines = b.split('\n');
            const isList = lines.length > 0 && lines.every((l) => /^\s*[-*] /.test(l));
            const last = i === blocks.length - 1;
            if (isList) {
                return _jsx("ul", { children: lines.map((l, j) => _jsx("li", { children: inline(l.replace(/^\s*[-*] /, '')) }, j)) }, i);
            }
            return (_jsxs("p", { children: [lines.map((l, j) => _jsxs("span", { children: [j > 0 ? _jsx("br", {}) : null, inline(l)] }, j)), streaming && last ? _jsx("span", { className: "ag-stream__caret", "aria-hidden": "true" }) : null] }, i));
        }) }));
}
/**
 * An inline chip with a play icon and a count, marking the evidence behind a sentence.
 *
 * Usage: right after the claim it supports; it opens the underlying items.
 *
 * Don't: use it for decoration or leave `onClick` unset when evidence exists.
 */
export function CitationChip({ count, noun = 'sources', onClick, className, style }) {
    return (_jsxs("button", { ...SRC, type: "button", className: cx('ag-cite', className), style: style, onClick: onClick, "aria-label": `${count} ${noun}`, children: [_jsx(Icon, { name: "play", size: 10 }), _jsx("span", { "aria-hidden": "true", children: count })] }));
}
/**
 * The provenance row under an answer: "Based on", dataset chips, a time range and "See more details".
 *
 * Usage: under every assistant answer that makes a claim.
 *
 * Don't: leave it out when the answer cites data, or fill it with sources the answer did not use.
 */
export function SourceChips({ sources, timeRange, onSeeMore, label = 'Based on', className, style }) {
    return (_jsxs("div", { ...SRC, className: cx('ag-sources', className), style: style, children: [_jsx("span", { className: "ag-sources__lead", children: label }), sources.map((s) => _jsx("span", { className: "ag-sources__chip", children: s.label }, s.id)), timeRange ? _jsx("span", { className: "ag-sources__chip ag-sources__chip--time", children: timeRange }) : null, onSeeMore ? _jsx("button", { type: "button", className: "ag-sources__more", onClick: onSeeMore, children: "See more details" }) : null] }));
}
/**
 * Copy, retry and thumbs controls under an answer.
 *
 * Usage: show after the answer finishes streaming.
 *
 * Don't: show while streaming, or use it for undo (undo is a labeled gap).
 */
export function FeedbackBar({ onCopy, onRetry, onRate, rating = null, className, style }) {
    return (_jsxs("div", { ...SRC, className: cx('ag-feedback', className), style: style, role: "group", "aria-label": "Response feedback", children: [_jsx("button", { type: "button", className: "ag-iconbtn", "aria-label": "Copy response", onClick: onCopy, children: _jsx(Icon, { name: "copy" }) }), _jsx("button", { type: "button", className: "ag-iconbtn", "aria-label": "Retry response", onClick: onRetry, children: _jsx(Icon, { name: "retry" }) }), _jsx("button", { type: "button", className: cx('ag-iconbtn', rating === 'up' && 'is-active'), "aria-label": "Good response", "aria-pressed": rating === 'up', onClick: () => onRate?.('up'), children: _jsx(Icon, { name: "thumb-up" }) }), _jsx("button", { type: "button", className: cx('ag-iconbtn', rating === 'down' && 'is-active'), "aria-label": "Bad response", "aria-pressed": rating === 'down', onClick: () => onRate?.('down'), children: _jsx(Icon, { name: "thumb-down" }) })] }));
}
/**
 * Follow-up questions offered after an answer.
 *
 * Usage: two or three, phrased as the user would ask them.
 *
 * Don't: offer more than four, or use for actions that change data.
 */
export function FollowUpChips({ suggestions, onSelect, className, style }) {
    return (_jsx("div", { ...SRC, className: cx('ag-followups', className), style: style, role: "group", "aria-label": "Suggested follow-ups", children: suggestions.map((s) => _jsx(SuggestionChip, { onClick: () => onSelect(s), children: s }, s)) }));
}
