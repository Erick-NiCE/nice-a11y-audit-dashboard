import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/*!
 * Internal engine shared by LineChart and AreaChart. Not re-exported.
 * One focusable datum per category column (its tooltip and accessible name
 * list every series), so a 12-month, 3-series chart is 12 stops, not 36.
 */
import { useState } from 'react';
import { ChartFrame, MARKERS, Marker, SERIES_DASHES, YAxis, formatCompact, formatFull, labelStride, niceScale, patternFill, seriesColor, } from '../BarChart/chartKit.js';
function Body(props) {
    const { api, categories, series, area, stacked, patterns, markers } = props;
    const { width, height, tabIndex, showTip, hideTip, uid } = api;
    const fmt = props.valueFormat ?? formatFull;
    const [active, setActive] = useState(null);
    // Cumulative values when stacked.
    const get = (si, ci) => series[si].data[ci] ?? null;
    const cum = series.map(() => categories.map(() => null));
    if (stacked) {
        categories.forEach((_, ci) => {
            let acc = 0;
            series.forEach((_s, si) => {
                const v = get(si, ci);
                if (v != null)
                    acc += v;
                cum[si][ci] = v == null ? null : acc;
            });
        });
    }
    else {
        series.forEach((_s, si) => categories.forEach((_, ci) => (cum[si][ci] = get(si, ci))));
    }
    let lo = area ? 0 : Infinity;
    let hi = -Infinity;
    cum.forEach((row) => row.forEach((v) => {
        if (v == null)
            return;
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
    }));
    if (!isFinite(lo))
        lo = 0;
    if (!isFinite(hi))
        hi = 1;
    const nice = niceScale(Math.min(lo, 0) === 0 || area ? Math.min(lo, 0) : lo, hi, 5);
    const longest = Math.max(...categories.map((c) => c.length), 1);
    const padTop = 14;
    const padBottom = 28;
    const padRight = 16;
    const padLeft = Math.max(36, formatCompact(nice.max).length * 7 + 16);
    const plotW = Math.max(10, width - padLeft - padRight);
    const plotH = Math.max(10, height - padTop - padBottom);
    const n = categories.length;
    const x = (i) => (n === 1 ? padLeft + plotW / 2 : padLeft + (i / (n - 1)) * plotW);
    const y = (v) => padTop + plotH - ((v - nice.min) / (nice.max - nice.min || 1)) * plotH;
    const step = n > 1 ? plotW / (n - 1) : plotW;
    const stride = labelStride(n, step, longest);
    const tipFor = (ci) => showTip({
        x: x(ci),
        y: Math.min(...series.map((_s, si) => (get(si, ci) == null ? padTop + plotH : y(cum[si][ci])))),
        title: categories[ci],
        rows: series.map((s, si) => ({
            label: s.name,
            value: get(si, ci) == null ? 'n/a' : fmt(get(si, ci)),
            color: seriesColor(si, s.color),
            shape: MARKERS[si % MARKERS.length],
        })),
    });
    const activate = (ci) => {
        setActive(ci);
        tipFor(ci);
    };
    const deactivate = () => {
        setActive(null);
        hideTip();
    };
    // Path segments broken at null gaps.
    const segments = (si) => {
        const segs = [];
        let cur = [];
        categories.forEach((_, ci) => {
            if (cum[si][ci] == null) {
                if (cur.length)
                    segs.push(cur);
                cur = [];
            }
            else
                cur.push(ci);
        });
        if (cur.length)
            segs.push(cur);
        return segs;
    };
    const lineD = (idxs, si) => idxs.map((ci, k) => `${k === 0 ? 'M' : 'L'}${x(ci)} ${y(cum[si][ci])}`).join('');
    // Draw order: stacked areas bottom-up reversed so the top series sits behind.
    const order = series.map((_, i) => i);
    if (stacked)
        order.reverse();
    return (_jsxs(_Fragment, { children: [_jsx(YAxis, { ticks: nice.ticks, scale: y, left: padLeft, right: padLeft + plotW, format: formatCompact }), categories.map((c, ci) => ci % stride === 0 ? (_jsx("text", { className: "lynn-chart-tick", x: x(ci), y: padTop + plotH + 18, textAnchor: "middle", "aria-hidden": "true", children: c }, ci)) : null), area
                ? order.map((si) => {
                    const color = seriesColor(si, series[si].color);
                    return segments(si).map((idxs, k) => {
                        const top = idxs.map((ci, j) => `${j === 0 ? 'M' : 'L'}${x(ci)} ${y(cum[si][ci])}`).join('');
                        let bottom;
                        if (stacked && si > 0) {
                            bottom = [...idxs]
                                .reverse()
                                .map((ci) => `L${x(ci)} ${y((cum[si - 1][ci] ?? 0))}`)
                                .join('');
                        }
                        else {
                            bottom = `L${x(idxs[idxs.length - 1])} ${y(0)}L${x(idxs[0])} ${y(0)}`;
                        }
                        const d = `${top}${bottom}Z`;
                        return (_jsxs("g", { pointerEvents: "none", children: [_jsx("path", { d: d, fill: color, fillOpacity: stacked ? 0.55 : 0.22 }), patterns && patternFill(uid, si) ? _jsx("path", { d: d, fill: patternFill(uid, si), opacity: 0.7 }) : null] }, `${si}-${k}`));
                    });
                })
                : null, _jsx("line", { className: "lynn-chart-baseline", x1: padLeft, x2: padLeft + plotW, y1: y(Math.max(nice.min, Math.min(0, nice.max))), y2: y(Math.max(nice.min, Math.min(0, nice.max))) }), series.map((s, si) => {
                const color = seriesColor(si, s.color);
                return (_jsxs("g", { pointerEvents: "none", children: [segments(si).map((idxs, k) => (_jsx("path", { d: lineD(idxs, si), fill: "none", stroke: color, strokeWidth: 2.25, strokeLinejoin: "round", strokeLinecap: "round", strokeDasharray: SERIES_DASHES[si % SERIES_DASHES.length] || undefined }, k))), categories.map((_, ci) => get(si, ci) != null && (markers || active === ci || n === 1) ? (_jsx(Marker, { shape: MARKERS[si % MARKERS.length], x: x(ci), y: y(cum[si][ci]), r: active === ci ? 5.5 : 3.5, color: color }, ci)) : null)] }, si));
            }), active != null ? (_jsx("line", { x1: x(active), x2: x(active), y1: padTop, y2: padTop + plotH, stroke: "var(--lynn-color-text-secondary)", strokeDasharray: "3 3", pointerEvents: "none" })) : null, categories.map((c, ci) => {
                const w = Math.max(8, n === 1 ? plotW : step);
                return (_jsxs("g", { "data-datum": ci, tabIndex: tabIndex(ci), role: "img", "aria-label": `${c}: ${series.map((s, si) => `${s.name} ${get(si, ci) == null ? 'no data' : fmt(get(si, ci))}`).join(', ')}`, onPointerEnter: () => activate(ci), onPointerLeave: deactivate, onFocus: () => activate(ci), onBlur: deactivate, children: [_jsx("rect", { x: x(ci) - w / 2, y: padTop, width: w, height: plotH, fill: "transparent" }), _jsx("rect", { x: x(ci) - w / 2, y: padTop, width: w, height: plotH, className: "lynn-chart-ring", rx: 3 })] }, ci));
            })] }));
}
export function LineCore(props) {
    const { series, categories, label, legend, valueFormat, kind } = props;
    const fmt = valueFormat ?? formatFull;
    const empty = categories.length === 0 || series.length === 0 || series.every((s) => s.data.every((v) => v == null));
    const items = series.map((s, i) => ({ swatch: seriesColor(i, s.color), label: s.name }));
    return (_jsx(ChartFrame, { kind: kind, label: label, title: props.title, description: props.description, height: props.height, legend: (legend ?? series.length > 1) ? items : undefined, loading: props.loading, empty: empty, emptyText: props.emptyText, showTable: props.showTable, className: props.className, style: props.style, table: {
            caption: label,
            head: ['Category', ...series.map((s) => s.name)],
            rows: categories.map((c, ci) => [c, ...series.map((s) => (s.data[ci] == null ? '' : fmt(s.data[ci])))]),
        }, children: (api) => _jsx(Body, { ...props, api: api }) }));
}
