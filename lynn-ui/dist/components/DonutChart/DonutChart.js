import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { ChartFrame, formatFull, patternFill, seriesColor, } from '../BarChart/chartKit.js';
const TAU = Math.PI * 2;
function arc(cx, cy, r0, r1, a0, a1) {
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (r, a) => `${cx + r * Math.sin(a)} ${cy - r * Math.cos(a)}`;
    return `M${p(r1, a0)}A${r1} ${r1} 0 ${large} 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 ${large} 0 ${p(r0, a0)}Z`;
}
/**
 * An SVG donut chart for parts of a whole.
 *
 * Lynn-designed, not yet validated against product designs. Slices carry a
 * hatch texture after the first and the legend prints each share, so nothing
 * depends on hue alone. Each slice is a keyboard stop (Tab in, arrows or Home
 * and End to move, Escape dismisses the tooltip), and a hidden data table
 * gives screen readers the same numbers.
 *
 * Usage: use for five slices or fewer that sum to a meaningful total; put the
 * headline number in `centerValue`. Pass `valueFormat` for units.
 *
 * Don't: don't use it to compare values across categories (use a `BarChart`),
 * and don't pass dozens of tiny slices; group the tail into an "Other" slice.
 */
export function DonutChart(props) {
    const { data, label, title, description, height = 220, centerValue, centerLabel = 'Total', valueFormat = formatFull, patterns = true, legend = true, showTable, loading, emptyText, className, style, } = props;
    const slices = data.filter((d) => d.value > 0);
    const total = slices.reduce((a, d) => a + d.value, 0);
    const pct = (v) => `${Math.round((v / total) * 100)}%`;
    const [active, setActive] = useState(null);
    return (_jsx(ChartFrame, { kind: "donut", label: label, title: title, description: description, height: height, legend: legend && total > 0
            ? slices.map((d, i) => ({
                swatch: seriesColor(i, d.color),
                label: `${d.label} ${pct(d.value)}`,
            }))
            : undefined, loading: loading, empty: total === 0, emptyText: emptyText, showTable: showTable, className: className, style: style, table: {
            caption: label,
            head: ['Slice', 'Value', 'Share'],
            rows: slices.map((d) => [d.label, valueFormat(d.value), total ? pct(d.value) : '']),
        }, children: ({ width, height: h, tabIndex, showTip, hideTip, uid }) => {
            const size = Math.min(width, h);
            const cx = width / 2;
            const cy = h / 2;
            const r1 = size / 2 - 6;
            const r0 = r1 * 0.64;
            const gap = slices.length > 1 ? 0.025 : 0;
            let acc = 0;
            return (_jsxs(_Fragment, { children: [slices.map((d, i) => {
                        const frac = d.value / total;
                        const a0 = acc * TAU + gap / 2;
                        const a1 = Math.min((acc + frac) * TAU - gap / 2, TAU - 0.0001);
                        const mid = (a0 + a1) / 2;
                        acc += frac;
                        const color = seriesColor(i, d.color);
                        const grow = active === i ? 4 : 0;
                        const tip = () => {
                            setActive(i);
                            showTip({
                                x: cx + (r1 + 4) * Math.sin(mid),
                                y: cy - (r1 + 4) * Math.cos(mid),
                                title: d.label,
                                rows: [
                                    { label: 'Value', value: valueFormat(d.value), color },
                                    { label: 'Share', value: pct(d.value) },
                                ],
                            });
                        };
                        const off = () => {
                            setActive(null);
                            hideTip();
                        };
                        const path = arc(cx, cy, r0, r1 + grow, a0, a1);
                        return (_jsxs("g", { "data-datum": i, tabIndex: tabIndex(i), role: "img", "aria-label": `${d.label}: ${valueFormat(d.value)}, ${pct(d.value)}`, onPointerEnter: tip, onPointerLeave: off, onFocus: tip, onBlur: off, children: [_jsx("path", { d: path, fill: color, className: "lynn-chart-mark" }), patterns && patternFill(uid, i) ? (_jsx("path", { d: path, fill: patternFill(uid, i), pointerEvents: "none" })) : null, _jsx("path", { d: path, className: "lynn-chart-ring" })] }, d.label + i));
                    }), _jsxs("g", { "aria-hidden": "true", pointerEvents: "none", children: [_jsx("text", { x: cx, y: cy - 2, textAnchor: "middle", className: "lynn-donut-center", children: centerValue ?? valueFormat(total) }), _jsx("text", { x: cx, y: cy + 16, textAnchor: "middle", className: "lynn-chart-tick", children: centerLabel })] })] }));
        } }));
}
