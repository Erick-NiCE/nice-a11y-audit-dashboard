import { jsx as _jsx } from "react/jsx-runtime";
import { LineCore } from './LineCore.js';
/**
 * An SVG line chart for trends over an ordered axis.
 *
 * Lynn-designed, not yet validated against product designs. Each series gets
 * its own color, dash pattern and marker shape, so the lines stay apart
 * without relying on hue. One focus stop per x position: Tab into the chart,
 * arrow keys or Home and End to move, and the tooltip lists every series at
 * that position (Escape dismisses it). A hidden data table mirrors the data
 * for screen readers; the chart reflows with its container.
 *
 * Usage: use for continuous or time-ordered data with up to five series, and
 * pass `valueFormat` for units. Use `AreaChart` when volume matters, and
 * `Sparkline` for an inline trend with no axes.
 *
 * Don't: don't use it for unordered categories (that is a `BarChart`), and
 * don't plot more than five series. Every series needs `data` as long as
 * `categories`; use `null` for a gap rather than 0.
 */
export function LineChart(props) {
    const { markers = true, ...rest } = props;
    return _jsx(LineCore, { ...rest, kind: "line", area: false, stacked: false, patterns: false, markers: markers });
}
