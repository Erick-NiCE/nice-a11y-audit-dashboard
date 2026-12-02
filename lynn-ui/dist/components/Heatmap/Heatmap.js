import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { ChartFrame, formatFull, labelStride } from '../BarChart/chartKit.js';
/**
 * An SVG heatmap: a grid of cells whose intensity encodes a value.
 *
 * Lynn-designed, not yet validated against product designs. Intensity is one
 * accent ramping up from the card surface, and values are printed in the cells
 * (turn `showValues` off only when cells get too small), so a reader never
 * has to decode shade alone. Tab enters the grid and the arrow keys move cell
 * to cell in two dimensions (Home and End jump to the row ends, Escape
 * dismisses the tooltip). A hidden data table carries the numbers.
 *
 * Usage: use for two categorical axes and one measure, such as hour by day or
 * queue by channel. Give it a stable `tone` and the same `valueFormat` as the
 * rest of the screen.
 *
 * Don't: don't use more than one hue or a diverging scale here, and don't
 * rely on the legend ramp to read exact values.
 */
export function Heatmap(props) {
    const { rows, columns, values, label, title, description, tone = 'blue', showValues = true, valueFormat = formatFull, showTable, loading, emptyText, className, style, } = props;
    const accent = `var(--lynn-color-${tone})`;
    const flat = values.flat().filter((v) => v != null);
    const min = flat.length ? Math.min(...flat) : 0;
    const max = flat.length ? Math.max(...flat) : 1;
    const cellH = 34;
    const height = 30 + rows.length * cellH + 34;
    const intensity = (v) => (max === min ? 0.6 : (v - min) / (max - min));
    const fillFor = (t) => `color-mix(in srgb, ${accent} ${Math.round(8 + t * 82)}%, var(--lynn-color-card))`;
    return (_jsx(ChartFrame, { kind: "heatmap", label: label, title: title, description: description, height: height, loading: loading, empty: rows.length === 0 || columns.length === 0 || flat.length === 0, emptyText: emptyText, showTable: showTable, className: className, style: style, table: {
            caption: label,
            head: ['Row', ...columns],
            rows: rows.map((r, ri) => [r, ...columns.map((_, ci) => (values[ri]?.[ci] == null ? '' : valueFormat(values[ri][ci])))]),
        }, children: ({ width, tabIndex, showTip, hideTip, uid }) => {
            const longest = Math.max(...rows.map((r) => r.length), 1);
            const padLeft = Math.min(140, longest * 6.6 + 16);
            const padTop = 26;
            const plotW = Math.max(10, width - padLeft - 4);
            const cellW = plotW / columns.length;
            const stride = labelStride(columns.length, cellW, Math.max(...columns.map((c) => c.length), 1));
            const cols = columns.length;
            const onKey = (e, r, c) => {
                let nr = r;
                let nc = c;
                if (e.key === 'ArrowRight')
                    nc = Math.min(cols - 1, c + 1);
                else if (e.key === 'ArrowLeft')
                    nc = Math.max(0, c - 1);
                else if (e.key === 'ArrowDown')
                    nr = Math.min(rows.length - 1, r + 1);
                else if (e.key === 'ArrowUp')
                    nr = Math.max(0, r - 1);
                else if (e.key === 'Home')
                    nc = 0;
                else if (e.key === 'End')
                    nc = cols - 1;
                else
                    return;
                e.preventDefault();
                e.currentTarget.ownerSVGElement
                    ?.querySelector(`[data-datum="${nr * cols + nc}"]`)
                    ?.focus();
            };
            return (_jsxs(_Fragment, { children: [columns.map((c, ci) => ci % stride === 0 ? (_jsx("text", { className: "lynn-chart-tick", x: padLeft + ci * cellW + cellW / 2, y: padTop - 9, textAnchor: "middle", "aria-hidden": "true", children: c }, c + ci)) : null), rows.map((r, ri) => (_jsxs("g", { children: [_jsx("text", { className: "lynn-chart-tick", x: padLeft - 8, y: padTop + ri * cellH + cellH / 2, textAnchor: "end", dominantBaseline: "middle", "aria-hidden": "true", children: r }), columns.map((c, ci) => {
                                const v = values[ri]?.[ci] ?? null;
                                const idx = ri * cols + ci;
                                const x = padLeft + ci * cellW + 1;
                                const y = padTop + ri * cellH + 1;
                                const w = Math.max(1, cellW - 2);
                                const t = v == null ? 0 : intensity(v);
                                const tip = () => showTip({
                                    x: x + w / 2,
                                    y,
                                    title: `${r}, ${c}`,
                                    rows: [{ label: 'Value', value: v == null ? 'n/a' : valueFormat(v) }],
                                });
                                return (_jsxs("g", { "data-datum": idx, tabIndex: tabIndex(idx), role: "img", "aria-label": `${r}, ${c}: ${v == null ? 'no data' : valueFormat(v)}`, onKeyDown: (e) => onKey(e, ri, ci), onPointerEnter: tip, onPointerLeave: hideTip, onFocus: tip, onBlur: hideTip, children: [_jsx("rect", { x: x, y: y, width: w, height: cellH - 2, rx: 4, style: { fill: v == null ? 'transparent' : fillFor(t) }, stroke: v == null ? 'var(--lynn-color-border)' : 'none', strokeDasharray: v == null ? '3 3' : undefined, className: "lynn-chart-mark" }), showValues && v != null && w > 26 ? (_jsx("text", { x: x + w / 2, y: y + (cellH - 2) / 2, textAnchor: "middle", dominantBaseline: "middle", "aria-hidden": "true", className: "lynn-chart-value", style: { fill: t > 0.62 ? 'var(--lynn-color-bg)' : 'var(--lynn-color-text)' }, children: formatCompactCell(v, valueFormat) })) : null, _jsx("rect", { x: x, y: y, width: w, height: cellH - 2, rx: 4, className: "lynn-chart-ring" })] }, c + ci));
                            })] }, r + ri))), _jsxs("g", { "aria-hidden": "true", children: [_jsx("text", { className: "lynn-chart-tick", x: padLeft, y: height - 8, children: valueFormat(min) }), _jsx("defs", { children: _jsxs("linearGradient", { id: `${uid}-ramp`, x1: "0", x2: "1", y1: "0", y2: "0", children: [_jsx("stop", { offset: "0", stopColor: fillFor(0) }), _jsx("stop", { offset: "1", stopColor: fillFor(1) })] }) }), _jsx("rect", { x: padLeft + 48, y: height - 18, width: Math.min(160, plotW - 100), height: 8, rx: 4, style: { fill: `url(#${uid}-ramp)` } }), _jsx("text", { className: "lynn-chart-tick", x: padLeft + 48 + Math.min(160, plotW - 100) + 8, y: height - 8, children: valueFormat(max) })] })] }));
        } }));
}
function formatCompactCell(v, f) {
    const s = f(v);
    return s;
}
