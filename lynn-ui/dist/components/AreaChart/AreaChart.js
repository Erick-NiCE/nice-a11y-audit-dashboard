import { jsx as _jsx } from "react/jsx-runtime";
import { LineCore } from '../LineChart/LineCore.js';
/**
 * An SVG area chart: a line chart with the volume filled in.
 *
 * Lynn-designed, not yet validated against product designs. Same behavior as
 * `LineChart` (one keyboard stop per x position, tooltip, hidden data table,
 * responsive), with filled areas hatched per series so they differ by texture
 * as well as hue.
 *
 * Usage: use for cumulative or volume-over-time data, with `stacked` when the
 * series are parts of one total. Keep series to four or fewer when overlaid.
 *
 * Don't: don't overlay more than two or three unstacked series (the fills
 * hide each other), and don't use a stacked area when the reader needs exact
 * values per series: reach for `LineChart` or `BarChart`.
 */
export function AreaChart(props) {
    const { stacked = false, patterns = true, ...rest } = props;
    return _jsx(LineCore, { ...rest, kind: "area", area: true, stacked: stacked, patterns: patterns, markers: false });
}
