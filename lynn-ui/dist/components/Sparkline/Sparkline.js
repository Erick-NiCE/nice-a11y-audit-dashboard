import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId } from 'react';
import { formatFull } from '../BarChart/chartKit.js';
/**
 * A tiny axis-less trend line for dense layouts (KPI tiles, table cells).
 *
 * Lynn-designed, not yet validated against product designs. It is one image
 * with a text summary (first, latest, low, high, direction), not a set of
 * focusable points: a sparkline is a glance, and the figure it summarizes
 * should also be written out nearby.
 *
 * Usage: put it beside the number it explains, set `label` to say what it
 * plots, and keep the same `tone` rule across a screen.
 *
 * Don't: don't use it as the only place a trend appears, and don't expect
 * hover or keyboard detail; use `LineChart` when readers need exact values.
 */
export function Sparkline(props) {
    const { data, tone = 'blue', width = 96, height = 28, area = false, showLast = true, label = 'Trend', valueFormat = formatFull, className, style, } = props;
    const gid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
    const classes = ['lynn-sparkline', className].filter(Boolean).join(' ');
    const color = `var(--lynn-color-${tone === 'electric-blue' ? 'electric-blue' : tone})`;
    if (data.length === 0) {
        return _jsx("span", { className: classes, style: { width, height, ...style }, role: "img", "aria-label": `${label}: no data` });
    }
    const min = Math.min(...data);
    const max = Math.max(...data);
    const pad = 3;
    const x = (i) => pad + (data.length === 1 ? (width - 2 * pad) / 2 : (i / (data.length - 1)) * (width - 2 * pad));
    const y = (v) => (max === min ? height / 2 : pad + (1 - (v - min) / (max - min)) * (height - 2 * pad));
    const line = data.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join('');
    const first = data[0];
    const last = data[data.length - 1];
    const dir = last > first ? 'up' : last < first ? 'down' : 'flat';
    const summary = `${label}: ${valueFormat(first)} to ${valueFormat(last)}, trending ${dir}, low ${valueFormat(min)}, high ${valueFormat(max)}`;
    return (_jsxs("svg", { className: classes, style: style, width: width, height: height, viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": summary, children: [area ? (_jsxs(_Fragment, { children: [_jsx("defs", { children: _jsxs("linearGradient", { id: `${gid}-g`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0", stopColor: color, stopOpacity: "0.35" }), _jsx("stop", { offset: "1", stopColor: color, stopOpacity: "0" })] }) }), _jsx("path", { d: `${line}L${x(data.length - 1)} ${height}L${x(0)} ${height}Z`, fill: `url(#${gid}-g)` })] })) : null, _jsx("path", { d: line, fill: "none", stroke: color, strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" }), showLast ? (_jsx("circle", { cx: x(data.length - 1), cy: y(last), r: 2.5, fill: color, stroke: "var(--lynn-color-card)", strokeWidth: 1 })) : null] }));
}
