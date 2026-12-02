import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCustomScrollbar } from '../../hooks/useCustomScrollbar.js';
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
export function ScrollArea(props) {
    const { children, radius = 'var(--lynn-radius-lg)', orientation = 'vertical', idleDelay = 900, ariaLabel, className, style, } = props;
    const { rootRef, viewportRef, thumbRef } = useCustomScrollbar({ orientation, idleDelay, geometry: 'path' });
    const rootStyle = {
        '--lynn-scroll-radius': radius,
        ...style,
    };
    return (_jsxs("div", { ref: rootRef, className: [
            'lynn-scroll-area',
            `lynn-scroll-area-${orientation}`,
            className,
        ]
            .filter(Boolean)
            .join(' '), style: rootStyle, children: [_jsx("div", { ref: viewportRef, className: "lynn-scroll-area-viewport", tabIndex: 0, role: "group", "aria-label": ariaLabel, children: _jsx("div", { className: "lynn-scroll-area-content", children: children }) }), _jsxs("svg", { className: "lynn-scroll-area-track", "aria-hidden": "true", focusable: "false", children: [_jsx("path", { ref: thumbRef, className: "lynn-scroll-area-hit" }), _jsx("path", { className: "lynn-scroll-area-rail" }), _jsx("path", { className: "lynn-scroll-area-thumb" })] })] }));
}
