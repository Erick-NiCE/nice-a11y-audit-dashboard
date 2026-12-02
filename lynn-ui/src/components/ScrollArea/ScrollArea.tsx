import type { CSSProperties, ReactNode } from 'react';
import { useCustomScrollbar } from '../../hooks/useCustomScrollbar.js';
import type { ScrollbarOrientation } from '../../hooks/useCustomScrollbar.js';

export type ScrollAreaOrientation = ScrollbarOrientation;

interface ScrollAreaCSSProperties extends CSSProperties {
  '--lynn-scroll-radius'?: string;
}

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
export function ScrollArea(props: ScrollAreaProps) {
  const {
    children,
    radius = 'var(--lynn-radius-lg)',
    orientation = 'vertical',
    idleDelay = 900,
    ariaLabel,
    className,
    style,
  } = props;

  const { rootRef, viewportRef, thumbRef } = useCustomScrollbar<
    HTMLDivElement,
    HTMLDivElement,
    SVGPathElement
  >({ orientation, idleDelay, geometry: 'path' });

  const rootStyle: ScrollAreaCSSProperties = {
    '--lynn-scroll-radius': radius,
    ...style,
  };

  return (
    <div
      ref={rootRef}
      className={[
        'lynn-scroll-area',
        `lynn-scroll-area-${orientation}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={rootStyle}
    >
      {/*
        `tabIndex={0}` is deliberate: a region that scrolls has to be
        reachable by keyboard, or its content is only readable with a mouse.
        The role/name pair is what stops that tab stop from being a silent one.
      */}
      <div
        ref={viewportRef}
        className="lynn-scroll-area-viewport"
        tabIndex={0}
        role="group"
        aria-label={ariaLabel}
      >
        {/*
          One wrapper the hook can hand to a `ResizeObserver`: content that
          grows or shrinks (a filter clearing, an image finishing) changes the
          thumb ratio without ever firing a scroll event.
        */}
        <div className="lynn-scroll-area-content">{children}</div>
      </div>
      {/*
        The curved track. No `viewBox`: the SVG is stretched over the root's
        padding box at 100% x 100%, so one user unit is one CSS px and the
        `d` the hook writes is plain px geometry of this element's own box -
        which is also what makes `getTotalLength()` return px of track.

        The hit path comes first so that `:hover` on it can reach the thumb
        path as a later sibling; it paints nothing, and only it opts back into
        pointer events, so the rest of the overlay stays click-through.
      */}
      <svg
        className="lynn-scroll-area-track"
        aria-hidden="true"
        focusable="false"
      >
        <path ref={thumbRef} className="lynn-scroll-area-hit" />
        <path className="lynn-scroll-area-rail" />
        <path className="lynn-scroll-area-thumb" />
      </svg>
    </div>
  );
}
