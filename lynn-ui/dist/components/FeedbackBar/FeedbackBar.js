import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { AiIconCheck, AiIconCopy, AiIconRefresh, AiIconThumbDown, AiIconThumbUp, } from '../AiLabel/aiIcons.js';
/**
 * `lynn/ai/feedback-bar`
 *
 * Copy, retry and thumbs controls under an answer. Every control is a real `button` with a name, and the thumbs
 * are toggle buttons (`aria-pressed`), so the state is not carried by color.
 *
 * Usage: render it after the answer has finished streaming, and keep
 * `rating` in your state so the pressed thumb survives a re-render.
 *
 * Don't: show it while text is still arriving, or use it for undo: reverting
 * what an agent did is `UndoBar`.
 */
export function FeedbackBar(props) {
    const { onCopy, onRetry, onRate, rating = null, className, style } = props;
    const [copied, setCopied] = useState(false);
    const timer = useRef(undefined);
    useEffect(() => () => window.clearTimeout(timer.current), []);
    const copy = () => {
        onCopy?.();
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), 2000);
    };
    const classes = ['lynn-ai-feedback', className].filter(Boolean).join(' ');
    return (_jsxs("div", { className: classes, style: style, role: "group", "aria-label": "Response feedback", children: [_jsx("button", { type: "button", className: "lynn-ai-iconbtn", "aria-label": "Copy response", onClick: copy, children: copied ? _jsx(AiIconCheck, {}) : _jsx(AiIconCopy, {}) }), onRetry ? (_jsx("button", { type: "button", className: "lynn-ai-iconbtn", "aria-label": "Retry response", onClick: onRetry, children: _jsx(AiIconRefresh, {}) })) : null, onRate ? (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "lynn-ai-iconbtn", "aria-label": "Good response", "aria-pressed": rating === 'up', onClick: () => onRate('up'), children: _jsx(AiIconThumbUp, {}) }), _jsx("button", { type: "button", className: "lynn-ai-iconbtn", "aria-label": "Bad response", "aria-pressed": rating === 'down', onClick: () => onRate('down'), children: _jsx(AiIconThumbDown, {}) })] })) : null, _jsx("span", { className: "lynn-ai-feedback-status", role: "status", children: copied ? 'Copied' : '' })] }));
}
