import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { renderBlocks } from './markdown.js';
function usePrefersReducedMotion() {
    const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false);
    useEffect(() => {
        if (typeof window.matchMedia !== 'function')
            return;
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const on = () => setReduced(mq.matches);
        mq.addEventListener('change', on);
        return () => mq.removeEventListener('change', on);
    }, []);
    return reduced;
}
/**
 * `lynn/ai/streaming-text`
 *
 * Streamed markdown with a caret while tokens arrive. It parses bold
 * and italic properly, including a half-arrived `**bold` mid stream, and only
 * shows a marker literally when it has no partner after streaming ends.
 *
 * Accessibility: while `streaming` the region is `aria-live="polite"` and
 * `aria-busy`, so assistive tech reads new text in sentences rather than per
 * token. When streaming ends it drops both and holds the final text. The
 * caret is decorative. Pass `animated={false}` (or let the OS reduced motion
 * setting do it) for a static caret and no fade.
 *
 * Usage: feed it the growing string in `text` and flip `streaming` to false
 * when the response is complete. Put it inside `Message` or `AiBriefingCard`.
 *
 * Don't: pass HTML (it is shown as text), or expect tables and images: only
 * the set above renders. And don't keep `streaming` true after the last token,
 * the region stays `aria-busy` and screen readers will wait.
 */
export function StreamingText(props) {
    const { text, streaming = false, animated = true, ariaLabel, className, style } = props;
    const reduced = usePrefersReducedMotion();
    const motion = animated && !reduced;
    const classes = [
        'lynn-ai-stream',
        streaming ? 'lynn-ai-stream-active' : null,
        motion ? null : 'lynn-ai-stream-still',
        className,
    ]
        .filter(Boolean)
        .join(' ');
    const caret = _jsx("span", { className: "lynn-ai-stream-caret", "aria-hidden": "true" });
    return (_jsxs("div", { className: classes, style: style, "aria-live": streaming ? 'polite' : undefined, "aria-busy": streaming || undefined, "aria-label": streaming ? ariaLabel : undefined, children: [renderBlocks(text, streaming, caret), streaming && text.trim() === '' ? caret : null] }));
}
