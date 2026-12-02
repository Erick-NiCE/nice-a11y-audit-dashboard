import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
export interface FunnelStage {
    label: string;
    value: number;
}
export interface FunnelProps {
    /** Stages in order, widest first. */
    stages: FunnelStage[];
    /** Accessible name. */
    label: string;
    title?: ReactNode;
    description?: ReactNode;
    /** Accent for the bars. Default `blue`. */
    tone?: AccentColor;
    /** Format values for labels, tooltip and table. */
    valueFormat?: (value: number) => string;
    /** Show the data table under the chart instead of hiding it visually. */
    showTable?: boolean;
    loading?: boolean;
    emptyText?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * An SVG funnel: stages narrowing by how many made it through.
 *
 * Lynn-designed, not yet validated against product designs. Each stage prints
 * its value, its share of the first stage and its step-to-step conversion, so
 * width is never the only carrier of meaning. Stages are keyboard stops (Tab
 * in, arrows or Home and End to move, Escape dismisses the tooltip) and a
 * hidden data table repeats the numbers.
 *
 * Usage: use for ordered steps where each is a subset of the one before
 * (visits, sign-ups, activations). Order stages widest first.
 *
 * Don't: don't use it for stages that are not subsets of each other (a
 * `BarChart` is honest there), and don't pass a stage larger than the one
 * before it.
 */
export declare function Funnel(props: FunnelProps): import("react").JSX.Element;
