import type { CSSProperties, ReactNode } from 'react';
import type { ChartSeries } from './chartKit.js';
export type { ChartSeries };
export type BarChartLayout = 'grouped' | 'stacked';
export type BarChartOrientation = 'vertical' | 'horizontal';
export interface BarChartProps {
    /** Category labels, one per bar group. */
    categories: string[];
    /** One or more series; each has one value per category. */
    series: ChartSeries[];
    /** `grouped` places series side by side, `stacked` piles them up. */
    layout?: BarChartLayout;
    /** `vertical` columns or `horizontal` bars (better for long labels and rankings). */
    orientation?: BarChartOrientation;
    /** Accessible name. Also the visible heading when `title` is omitted from view. */
    label: string;
    /** Visible heading above the chart. */
    title?: ReactNode;
    /** One line under the heading. */
    description?: ReactNode;
    /** Chart height in px. Width always fills the container. Default 240. */
    height?: number;
    /** Print each bar's value on it. Off by default. */
    showValues?: boolean;
    /** Format values for the axis labels, tooltip and table. */
    valueFormat?: (value: number) => string;
    /** Hatch series after the first so they differ by texture, not only hue. Default on. */
    patterns?: boolean;
    /** Show the legend. Default on when there is more than one series. */
    legend?: boolean;
    /** Show the data table under the chart instead of hiding it visually. */
    showTable?: boolean;
    loading?: boolean;
    /** Shown instead of the chart when there are no categories or every value is empty. */
    emptyText?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * An SVG bar chart: grouped or stacked, vertical or horizontal.
 *
 * Lynn-designed, not yet validated against product designs. Covers the
 * bar-chart need in Lyra's `chart-theme` and the Agentic dashboards, drawn in
 * house from Lynn tokens (no charting dependency).
 *
 * Series use the Lynn palette in a colorblind-safe order, and every series
 * after the first is hatched so no meaning rides on hue alone. Hover or focus
 * a bar for the tooltip; Tab enters the chart and the arrow keys, Home and End
 * move bar to bar (Escape dismisses the tooltip). A visually hidden data table
 * carries the same numbers for screen readers, and the chart reflows with its
 * container.
 *
 * Usage: pass `categories` plus `series`; keep to five series or fewer and put
 * long category names on `orientation="horizontal"`. Set `valueFormat` for
 * units, and `showValues` when the exact numbers matter more than the shape.
 * Use `loading` while data is in flight and `emptyText` for the zero state.
 *
 * Don't: don't stack series that are not parts of one whole, and don't start
 * an axis above zero (bars encode length). Every series needs `data` of the
 * same length as `categories`; missing values are treated as gaps.
 */
export declare function BarChart(props: BarChartProps): import("react").JSX.Element;
