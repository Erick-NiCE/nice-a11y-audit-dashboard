import type { CSSProperties, ReactNode } from 'react';
export interface DonutDatum {
    label: string;
    value: number;
    /** Any CSS color. Defaults to the Lynn palette in order. */
    color?: string;
}
export interface DonutChartProps {
    /** The slices. Zero and negative values are dropped. */
    data: DonutDatum[];
    /** Accessible name. */
    label: string;
    title?: ReactNode;
    description?: ReactNode;
    /** Chart height in px; the ring is sized to fit. Default 220. */
    height?: number;
    /** Big text in the hole. Defaults to the total. */
    centerValue?: ReactNode;
    /** Small text under the center value. Defaults to "Total". */
    centerLabel?: ReactNode;
    /** Format values for tooltip, legend and table. */
    valueFormat?: (value: number) => string;
    /** Hatch slices after the first so they differ by texture. Default on. */
    patterns?: boolean;
    /** Show the legend (with each slice's share). Default on. */
    legend?: boolean;
    /** Show the data table under the chart instead of hiding it visually. */
    showTable?: boolean;
    loading?: boolean;
    emptyText?: ReactNode;
    className?: string;
    style?: CSSProperties;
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
export declare function DonutChart(props: DonutChartProps): import("react").JSX.Element;
