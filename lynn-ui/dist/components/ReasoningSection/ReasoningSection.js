import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { AiIconChevronDown, AiIconChevronRight } from '../AiLabel/aiIcons.js';
import { ShimmerText } from '../ShimmerText/ShimmerText.js';
/**
 * `lynn/ai/reasoning-section`
 *
 * A collapsible "how I got this" section above an answer, with a shimmering
 * heading while the model is still reasoning. It is a real disclosure: a `button` with
 * `aria-expanded` and `aria-controls`.
 *
 * Usage: while `streaming` it opens by itself; once the answer is final it
 * collapses again unless the person opened or closed it, in which case their
 * choice sticks. The toggle is never disabled, so keyboard users can always
 * collapse a long stream.
 *
 * Don't: present reasoning as verified fact, or render it with no way to
 * expand it.
 */
export function ReasoningSection(props) {
    const { title = 'Reasoning', streamingTitle = 'Thinking', streaming = false, defaultOpen = false, open, onOpenChange, children, className, style, } = props;
    const [touched, setTouched] = useState(null);
    const bodyId = useId();
    const shown = open ?? touched ?? (streaming || defaultOpen);
    const toggle = () => {
        const next = !shown;
        if (open === undefined)
            setTouched(next);
        onOpenChange?.(next);
    };
    const classes = ['lynn-ai-reason', className].filter(Boolean).join(' ');
    return (_jsxs("div", { className: classes, style: style, children: [_jsxs("button", { type: "button", className: "lynn-ai-toggle", "aria-expanded": shown, "aria-controls": bodyId, onClick: toggle, children: [shown ? _jsx(AiIconChevronDown, { size: 14 }) : _jsx(AiIconChevronRight, { size: 14 }), streaming ? (_jsx(ShimmerText, { className: "lynn-ai-shimmer", children: streamingTitle })) : (_jsx("span", { children: title }))] }), _jsx("div", { id: bodyId, className: "lynn-ai-reason-body", hidden: !shown, "aria-live": streaming ? 'polite' : undefined, children: children })] }));
}
