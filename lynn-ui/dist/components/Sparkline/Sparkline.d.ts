import type { CSSProperties } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
export interface SparklineProps {
    /** Values in order, oldest first. At least two to draw a line. */
    data: number[];
    /** Accent for the line and fill. Default `blue`. */
    tone?: AccentColor;
    /** Width in px. Default 96. */
    width?: number;
    /** Height in px. Default 28. */
    height?: number;
    /** Fill under the line. */
    area?: boolean;
    /** Dot on the latest value. Default on. */
    showLast?: boolean;
    /** Describes what is plotted, for example "Handle time, last 14 days". */
    label?: string;
    /** Format values for the accessible summary. */
    valueFormat?: (value: number) => string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A tiny axis-less trend line for dense layouts (KPI tiles, table cells).
 *
 * Lynn-designed, not yet validated against product designs. It is one image
 * with a text summary (first, latest, low, high, direction), not a set of
 * focusable points: a sparkline is a glance, and the figure it summarizes
 * should also be written out nearby.
 *
 * Usage: put it beside the number it explains, set `label` to say what it
 * plots, and keep the same `tone` rule across a screen.
 *
 * Don't: don't use it as the only place a trend appears, and don't expect
 * hover or keyboard detail; use `LineChart` when readers need exact values.
 */
export declare function Sparkline(props: SparklineProps): import("react").JSX.Element;
