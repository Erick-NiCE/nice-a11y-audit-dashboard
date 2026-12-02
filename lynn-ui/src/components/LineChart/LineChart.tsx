import type { CSSProperties, ReactNode } from 'react';
import { LineCore } from './LineCore.js';
import type { ChartSeries } from '../BarChart/chartKit.js';

export interface LineChartProps {
  /** X-axis labels, in order (dates, months, steps). */
  categories: string[];
  /** One or more series; each has one value per category, `null` for a gap. */
  series: ChartSeries[];
  /** Accessible name. */
  label: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Chart height in px. Width fills the container. Default 240. */
  height?: number;
  /** Format values for axis, tooltip and table. */
  valueFormat?: (value: number) => string;
  /** Mark every point (shape differs per series). Default on. */
  markers?: boolean;
  /** Show the legend. Default on when there is more than one series. */
  legend?: boolean;
  /** Show the data table under the chart instead of hiding it visually. */
  showTable?: boolean;
  loading?: boolean;
  emptyText?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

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
export function LineChart(props: LineChartProps) {
  const { markers = true, ...rest } = props;
  return <LineCore {...rest} kind="line" area={false} stacked={false} patterns={false} markers={markers} />;
}
