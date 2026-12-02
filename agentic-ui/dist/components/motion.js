import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { SRC, cx } from './internal.js';
/**
 * Text with a moving highlight that says "the agent is working on this".
 *
 * Usage: wrap a status label ("Thinking", "Reading 3 sources") while it is streaming; set `active={false}` when it finishes.
 *
 * Don't: use it for body copy or for anything that is not live. Under prefers-reduced-motion it renders as static text.
 */
export function ShimmerText({ children, active = true, className, style }) {
    return (_jsx("span", { ...SRC, className: cx('ag-shimmer', active && 'ag-shimmer--active', className), style: style, children: children }));
}
/**
 * A small dot that pulses while an agent is live.
 *
 * Usage: pair with a text label; `label` is always required so color is never the only cue.
 *
 * Don't: use it as the only indicator of a state, and do not invent an agent presence model with it: presence is a labeled gap.
 */
export function PulseDot({ tone = 'live', label, showLabel = false, pulse = true, className, style }) {
    return (_jsxs("span", { ...SRC, className: cx('ag-pulse', `ag-pulse--${tone}`, className), style: style, children: [_jsx("span", { className: cx('ag-pulse__dot', pulse && 'ag-pulse__dot--pulse'), "aria-hidden": "true" }), _jsx("span", { className: showLabel ? 'ag-pulse__label' : 'ag-sr-only', children: label })] }));
}
/**
 * Loading placeholder rows that shimmer until real content arrives.
 *
 * Usage: show while an AI surface is computing; replace with the content, do not keep both.
 *
 * Don't: use it for streaming text (use `ShimmerText` and `StreamingText`). The last row is shorter on purpose.
 */
export function Skeleton({ lines = 3, rowHeight = '12px', label = 'Loading', className, style }) {
    return (_jsx("div", { ...SRC, className: cx('ag-skeleton', className), style: style, role: "status", "aria-live": "polite", "aria-label": label, children: Array.from({ length: lines }, (_, i) => (_jsx("span", { className: "ag-skeleton__row", style: { height: rowHeight, width: i === lines - 1 && lines > 1 ? '60%' : '100%' }, "aria-hidden": "true" }, i))) }));
}
/**
 * Fades and lifts new content in, for new feed items and freshly generated cards.
 *
 * Usage: wrap each new `AttentionItem` or card as it is added; pass `index` to stagger.
 *
 * Don't: wrap content that is already on screen, or everything on first paint. Disabled under prefers-reduced-motion.
 */
export function Reveal({ children, index = 0, className, style }) {
    return (_jsx("div", { ...SRC, className: cx('ag-reveal', className), style: { animationDelay: `${index * 60}ms`, ...style }, children: children }));
}
/**
 * A step trace: what the agent did, is doing, and has left to do. Also exported as `Stepper` (horizontal).
 *
 * Usage: show plain-language steps in order; exactly one step should be `active` while running.
 *
 * Don't: use it as a tool-call trace or an agent plan with progress. Those need their own design and are labeled gaps.
 */
export function Timeline({ steps, orientation = 'vertical', label = 'Steps', className, style }) {
    return (_jsx("ol", { ...SRC, className: cx('ag-timeline', `ag-timeline--${orientation}`, className), style: style, "aria-label": label, children: steps.map((s, i) => (_jsxs("li", { className: cx('ag-timeline__step', `ag-timeline__step--${s.status}`), "aria-current": s.status === 'active' ? 'step' : undefined, children: [_jsx("span", { className: "ag-timeline__marker", "aria-hidden": "true", children: s.status === 'done' ? '✓' : i + 1 }), _jsxs("span", { className: "ag-timeline__body", children: [_jsx("span", { className: "ag-timeline__title", children: s.title }), s.detail ? _jsx("span", { className: "ag-timeline__detail", children: s.detail }) : null, _jsx("span", { className: "ag-sr-only", children: s.status === 'done' ? ' (done)' : s.status === 'active' ? ' (in progress)' : ' (pending)' })] })] }, s.id))) }));
}
/** The horizontal form of {@link Timeline}. */
export function Stepper(props) {
    return _jsx(Timeline, { ...props, orientation: "horizontal" });
}
/**
 * A radial score gauge with the value in the middle.
 *
 * Usage: for one bounded score (0 to max). The value is printed, so it never relies on arc length alone.
 *
 * Don't: use it for unbounded counts (use `KpiTile`) or show a confidence level with it: a confidence indicator is a labeled gap.
 */
export function GaugeRing({ value, max = 100, label, size = 72, tone = 'primary', className, style }) {
    const r = 16;
    const c = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(1, value / max));
    return (_jsxs("div", { ...SRC, className: cx('ag-gauge', `ag-gauge--${tone}`, className), style: { width: size, height: size, ...style }, role: "img", "aria-label": `${label}: ${value} out of ${max}`, children: [_jsxs("svg", { viewBox: "0 0 40 40", width: size, height: size, "aria-hidden": "true", children: [_jsx("circle", { className: "ag-gauge__track", cx: "20", cy: "20", r: r, fill: "none", strokeWidth: "4" }), _jsx("circle", { className: "ag-gauge__arc", cx: "20", cy: "20", r: r, fill: "none", strokeWidth: "4", strokeLinecap: "round", strokeDasharray: `${c * pct} ${c}`, transform: "rotate(-90 20 20)" })] }), _jsx("span", { className: "ag-gauge__value", "aria-hidden": "true", children: value })] }));
}
