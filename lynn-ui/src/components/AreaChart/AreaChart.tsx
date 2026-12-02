import type { CSSProperties, ReactNode } from 'react';
import { LineCore } from '../LineChart/LineCore.js';
import type { ChartSeries } from '../BarChart/chartKit.js';

export interface AreaChartProps {
  /** X-axis labels, in order. */
  categories: string[];
  /** One or more series; each has one value per category. */
  series: ChartSeries[];
  /** Accessible name. */
  label: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Chart height in px. Width fills the container. Default 240. */
  height?: number;
  /** Pile the series into a running total instead of overlaying them. */
  stacked?: boolean;
  /** Format values for axis, tooltip and table. */
  valueFormat?: (value: number) => string;
  /** Hatch series after the first so fills differ by texture. Default on. */
  patterns?: boolean;
  legend?: boolean;
  /** Show the data table under the chart instead of hiding it visually. */
  showTable?: boolean;
  loading?: boolean;
  emptyText?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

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
export function AreaChart(props: AreaChartProps) {
  const { stacked = false, patterns = true, ...rest } = props;
  return <LineCore {...rest} kind="area" area stacked={stacked} patterns={patterns} markers={false} />;
}
