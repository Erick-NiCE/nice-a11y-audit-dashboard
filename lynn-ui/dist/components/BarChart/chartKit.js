import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/*!
 * Internal chart kit shared by the shell group's SVG charts (BarChart,
 * LineChart, AreaChart, DonutChart, Heatmap, Funnel). Not re-exported from
 * the package. Lynn-designed, not yet validated against product designs.
 *
 * What it gives every chart: a measured width (ResizeObserver, so charts
 * reflow with their container), a shared legend/tooltip/empty/loading frame, a
 * visually hidden data table for screen readers, roving keyboard focus over
 * the data marks, and the non-color cues (marker shapes, dash patterns,
 * fill hatching) that keep series distinguishable without hue.
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, } from 'react';
import { Legend } from '../Legend/Legend.js';
import { ShellIcon } from '../AppShell/shellIcons.js';
/** Series colors, in order. Chosen to stay apart under the common color
 *  vision deficiencies (blue / coral / emerald / violet / teal) and redefined
 *  per theme by tokens, so they hold contrast in `light` too. */
export const SERIES_COLORS = [
    'var(--lynn-color-blue)',
    'var(--lynn-color-coral)',
    'var(--lynn-color-emerald)',
    'var(--lynn-color-lynn)',
    'var(--lynn-color-teal)',
];
/** Line dash per series index (empty = solid). */
export const SERIES_DASHES = ['', '7 4', '2 4', '10 4 2 4', '4 2'];
export const MARKERS = ['circle', 'square', 'triangle', 'diamond', 'cross'];
export function seriesColor(i, override) {
    return override ?? SERIES_COLORS[i % SERIES_COLORS.length];
}
const compact = new Intl.NumberFormat(undefined, {
    notation: 'compact',
    maximumFractionDigits: 1,
});
export const formatCompact = (n) => compact.format(n);
export const formatFull = (n) => n.toLocaleString();
/** Round a value range to tidy tick values. */
export function niceScale(min, max, count = 5) {
    if (min === max) {
        if (max === 0)
            max = 1;
        else if (min > 0)
            min = 0;
        else
            max = 0;
    }
    const rough = (max - min) / Math.max(1, count);
    const pow = Math.pow(10, Math.floor(Math.log10(rough)));
    const frac = rough / pow;
    const step = (frac < 1.5 ? 1 : frac < 3 ? 2 : frac < 7 ? 5 : 10) * pow;
    const lo = Math.floor(min / step) * step;
    const hi = Math.ceil(max / step) * step;
    const ticks = [];
    for (let v = lo; v <= hi + step / 2; v += step) {
        ticks.push(Math.round(v / step) * step);
    }
    return { min: lo, max: hi, ticks };
}
/** Width of an element, tracked with a ResizeObserver. */
export function useMeasuredWidth(initial = 480) {
    const ref = useRef(null);
    const [width, setWidth] = useState(initial);
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const read = () => {
            const w = Math.floor(el.getBoundingClientRect().width);
            if (w > 0)
                setWidth(w);
        };
        read();
        if (typeof ResizeObserver === 'undefined')
            return;
        const ro = new ResizeObserver(read);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);
    return [ref, width];
}
/** A marker glyph centered on (x, y). */
export function Marker(props) {
    const { shape, x, y, r = 4, color } = props;
    const common = {
        fill: color,
        stroke: 'var(--lynn-color-card)',
        strokeWidth: 1.5,
    };
    switch (shape) {
        case 'square':
            return _jsx("rect", { x: x - r, y: y - r, width: r * 2, height: r * 2, ...common });
        case 'triangle':
            return (_jsx("path", { d: `M${x} ${y - r - 1}L${x + r + 1} ${y + r}L${x - r - 1} ${y + r}Z`, ...common }));
        case 'diamond':
            return _jsx("path", { d: `M${x} ${y - r - 1}L${x + r + 1} ${y}L${x} ${y + r + 1}L${x - r - 1} ${y}Z`, ...common });
        case 'cross':
            return (_jsx("path", { d: `M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`, fill: "none", stroke: color, strokeWidth: 3, strokeLinecap: "round" }));
        default:
            return _jsx("circle", { cx: x, cy: y, r: r, ...common });
    }
}
/** Hatching overlays, so adjacent series differ by texture as well as hue. */
export function PatternDefs({ id }) {
    const line = {
        stroke: 'var(--lynn-color-bg)',
        strokeOpacity: 0.6,
        strokeWidth: 1.6,
    };
    return (_jsxs("defs", { children: [_jsx("pattern", { id: `${id}-p1`, width: "7", height: "7", patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: _jsx("line", { x1: "0", y1: "0", x2: "0", y2: "7", ...line }) }), _jsx("pattern", { id: `${id}-p2`, width: "6", height: "6", patternUnits: "userSpaceOnUse", children: _jsx("circle", { cx: "3", cy: "3", r: "1.3", fill: "var(--lynn-color-bg)", fillOpacity: "0.6" }) }), _jsx("pattern", { id: `${id}-p3`, width: "6", height: "6", patternUnits: "userSpaceOnUse", children: _jsx("line", { x1: "0", y1: "3", x2: "6", y2: "3", ...line }) }), _jsxs("pattern", { id: `${id}-p4`, width: "7", height: "7", patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: [_jsx("line", { x1: "0", y1: "0", x2: "0", y2: "7", ...line }), _jsx("line", { x1: "0", y1: "0", x2: "7", y2: "0", ...line })] })] }));
}
/** `url(#...)` of the hatch for series `i`, or undefined for the plain first one. */
export function patternFill(id, i) {
    const n = i % 5;
    return n === 0 ? undefined : `url(#${id}-p${n})`;
}
/**
 * Shared frame: heading, SVG viewport, legend, tooltip, hidden table, and the
 * loading/empty states. Charts draw only their marks inside `children`.
 */
export function ChartFrame(props) {
    const { label, title, description, height = 240, legend, loading, empty, emptyText = 'No data to show', table, showTable, className, style, kind, children, aside, } = props;
    const [wrapRef, width] = useMeasuredWidth();
    const [tip, setTip] = useState(null);
    const [rov, setRov] = useState(0);
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
    const svgRef = useRef(null);
    const showTip = useCallback((t) => setTip(t), []);
    const hideTip = useCallback(() => setTip(null), []);
    // WCAG 1.4.13: the tooltip is dismissible without moving focus or pointer.
    useEffect(() => {
        if (!tip)
            return;
        const onKey = (e) => {
            if (e.key === 'Escape')
                setTip(null);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [tip]);
    const onFocusCapture = (e) => {
        const idx = e.target.getAttribute?.('data-datum');
        if (idx != null)
            setRov(Number(idx));
    };
    const onKeyDown = (e) => {
        const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
        if (!keys.includes(e.key) || e.defaultPrevented)
            return;
        const items = Array.from(svgRef.current?.querySelectorAll('[data-datum]') ?? []);
        if (items.length === 0)
            return;
        const cur = items.findIndex((n) => n === document.activeElement);
        let next = cur;
        if (e.key === 'Home')
            next = 0;
        else if (e.key === 'End')
            next = items.length - 1;
        else if (e.key === 'ArrowRight' || e.key === 'ArrowDown')
            next = Math.min(items.length - 1, cur + 1);
        else
            next = Math.max(0, cur - 1);
        e.preventDefault();
        items[next]?.focus();
    };
    const api = {
        width,
        height,
        tabIndex: (i) => (i === rov ? 0 : -1),
        showTip,
        hideTip,
        uid,
    };
    const left = Math.min(Math.max(tip?.x ?? 0, 96), Math.max(96, width - 96));
    const classes = ['lynn-chart', `lynn-chart-${kind}`, className].filter(Boolean).join(' ');
    return (_jsxs("figure", { className: classes, style: style, "aria-busy": loading || undefined, children: [title || description ? (_jsxs("figcaption", { className: "lynn-chart-head", children: [title ? _jsx("span", { className: "lynn-chart-title", children: title }) : null, description ? _jsx("span", { className: "lynn-chart-desc", children: description }) : null] })) : null, _jsxs("div", { className: "lynn-chart-body", children: [_jsx("div", { className: "lynn-chart-plot", ref: wrapRef, style: { height }, children: loading ? (_jsxs("div", { className: "lynn-chart-state lynn-chart-loading", role: "status", children: [_jsx("span", { className: "lynn-chart-shimmer", "aria-hidden": "true" }), _jsxs("span", { className: "lynn-chart-sr", children: ["Loading ", label] })] })) : empty ? (_jsxs("div", { className: "lynn-chart-state lynn-chart-empty", children: [_jsx(ShellIcon.Inbox, {}), _jsx("span", { children: emptyText })] })) : (_jsxs(_Fragment, { children: [_jsxs("svg", { ref: svgRef, className: "lynn-chart-svg", width: width, height: height, viewBox: `0 0 ${width} ${height}`, role: "group", "aria-label": label, onKeyDown: onKeyDown, onFocusCapture: onFocusCapture, children: [_jsx(PatternDefs, { id: uid }), children(api)] }), tip ? (_jsxs("div", { className: "lynn-chart-tip", style: { left, top: tip.y }, "aria-hidden": "true", children: [tip.title ? _jsx("div", { className: "lynn-chart-tip-title", children: tip.title }) : null, tip.rows.map((r, i) => (_jsxs("div", { className: "lynn-chart-tip-row", children: [r.color ? (_jsx("svg", { width: "10", height: "10", viewBox: "0 0 10 10", "aria-hidden": "true", children: _jsx(Marker, { shape: r.shape ?? 'square', x: 5, y: 5, r: 3.5, color: r.color }) })) : null, _jsx("span", { className: "lynn-chart-tip-label", children: r.label }), _jsx("span", { className: "lynn-chart-tip-value", children: r.value })] }, i)))] })) : null] })) }), aside] }), legend && legend.length > 0 && !loading && !empty ? (_jsx(Legend, { items: legend, className: "lynn-chart-legend" })) : null, !loading && !empty ? (_jsxs("table", { className: showTable ? 'lynn-chart-table' : 'lynn-chart-table lynn-chart-sr', children: [_jsx("caption", { children: table.caption }), _jsx("thead", { children: _jsx("tr", { children: table.head.map((h, i) => (_jsx("th", { scope: "col", children: h }, i))) }) }), _jsx("tbody", { children: table.rows.map((r, ri) => (_jsx("tr", { children: r.map((c, ci) => ci === 0 ? (_jsx("th", { scope: "row", children: c }, ci)) : (_jsx("td", { children: c }, ci))) }, ri))) })] })) : null] }));
}
/** Y-axis ticks and horizontal gridlines. */
export function YAxis(props) {
    const { ticks, scale, left, right, format } = props;
    return (_jsx("g", { className: "lynn-chart-axis", "aria-hidden": "true", children: ticks.map((t) => (_jsxs("g", { children: [_jsx("line", { className: "lynn-chart-grid", x1: left, x2: right, y1: scale(t), y2: scale(t) }), _jsx("text", { className: "lynn-chart-tick", x: left - 8, y: scale(t), textAnchor: "end", dominantBaseline: "middle", children: format(t) })] }, t))) }));
}
/** Pick the label stride so category labels never collide. */
export function labelStride(_count, step, longest) {
    const need = longest * 6.4 + 10;
    return Math.max(1, Math.ceil(need / Math.max(1, step)));
}
