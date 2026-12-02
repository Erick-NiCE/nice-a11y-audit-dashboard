import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
export interface HeatmapProps {
    /** Row labels, top to bottom. */
    rows: string[];
    /** Column labels, left to right. */
    columns: string[];
    /** `values[row][column]`. `null` draws an empty cell. */
    values: (number | null)[][];
    /** Accessible name. */
    label: string;
    title?: ReactNode;
    description?: ReactNode;
    /** Accent the intensity ramps toward. Default `blue`. */
    tone?: AccentColor;
    /** Print each cell's value in it. Default on. */
    showValues?: boolean;
    /** Format values for cells, tooltip and table. */
    valueFormat?: (value: number) => string;
    /** Show the data table under the chart instead of hiding it visually. */
    showTable?: boolean;
    loading?: boolean;
    emptyText?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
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
export declare function Heatmap(props: HeatmapProps): import("react").JSX.Element;
