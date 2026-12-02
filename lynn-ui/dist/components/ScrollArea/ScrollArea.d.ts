import type { CSSProperties, ReactNode } from 'react';
import type { ScrollbarOrientation } from '../../hooks/useCustomScrollbar.js';
export type ScrollAreaOrientation = ScrollbarOrientation;
export interface ScrollAreaProps {
    /** The scrolling content. */
    children: ReactNode;
    /**
     * Corner radius the bar curves through, as a CSS length. Set it to the
     * container's *own* `border-radius`: this is the one value that decides
     * whether the bar follows the card's silhouette or cuts across it. Any CSS
     * length works (`px`, `rem`, a `calc()`). Defaults to `var(--lynn-radius-lg)`.
     */
    radius?: string;
    /** Which axis scrolls. The other one is left to the page. */
    orientation?: ScrollAreaOrientation;
    /** ms of no scrolling and no hover before the bar fades out. */
    idleDelay?: number;
    /**
     * Accessible name for the scrollable region. Worth passing: the viewport
     * is a real tab stop (a region that scrolls has to be keyboard-reachable),
     * and without a name that stop announces nothing.
     */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A scrollable region whose scrollbar is a curve, not a straight rule.
 *
 * The native bar is hidden and replaced by an overlay bar that follows the
 * container's own rounded corner (top-right corner, right edge, bottom-right
 * corner), so it wraps the card's curve rather than stopping short of it. The
 * thumb is draggable, sized to the visible fraction of the content, and the
 * whole bar fades out after `idleDelay` ms of no scrolling and no hover.
 * The viewport is a real keyboard tab stop (arrow keys, Page Up/Down, Home and
 * End scroll it), and under `prefers-reduced-motion: reduce` the bar still
 * appears and disappears but without a fade.
 *
 * Usage: give the element a bounded size - a `max-height`, or `flex: 1` plus
 * `min-height: 0` inside a column - because the region can only scroll if
 * something stops it from growing to fit its content. Inside a flex or
 * fixed-height parent, also pass `style={{ height: '100%' }}` so it fills that
 * parent. Pass `radius` whenever the surrounding surface is not on
 * `--lynn-radius-lg`; set it to the container's own `border-radius`, since
 * that value is what the curve is built from and a wrong one gives a bar that
 * misses the container's corner. Pass `ariaLabel` so the tab stop is named.
 *
 * Don't: don't nest one inside another on the same axis - the inner region
 * swallows the wheel and the outer thumb then only moves once the inner one
 * has bottomed out, which reads as a stuck bar. And don't reach for this to
 * style the *page's* scrollbar: it only ever governs its own viewport, and
 * the document's bar is the browser's to draw.
 */
export declare function ScrollArea(props: ScrollAreaProps): import("react").JSX.Element;
