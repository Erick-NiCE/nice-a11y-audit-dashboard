import type { CSSProperties } from 'react';
export interface StreamingTextProps {
    /**
     * The markdown so far. Renders headings, paragraphs, bullet and numbered
     * lists, blockquotes, fenced code, and inline **bold**, *italic*, `code`
     * and [links](https://...). Never injected as HTML.
     */
    text: string;
    /** True while tokens are still arriving: shows a caret and makes the region a polite, busy live region. */
    streaming?: boolean;
    /**
     * Animate the caret and fade new blocks in. Set `false` for a fully static
     * render; it is forced off when the person prefers reduced motion.
     */
    animated?: boolean;
    /** Accessible name for the live region while streaming. Defaults to none. */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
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
export declare function StreamingText(props: StreamingTextProps): import("react").JSX.Element;
