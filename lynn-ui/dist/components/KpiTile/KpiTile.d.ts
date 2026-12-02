import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
export type KpiStatus = 'neutral' | 'success' | 'warning' | 'critical';
export type KpiSentiment = 'good' | 'bad' | 'neutral';
export type KpiDirection = 'up' | 'down' | 'flat';
export interface KpiTileProps {
    /** What the KPI is, for example "Average handle time". */
    label: string;
    /** The big value, already formatted. */
    value: ReactNode;
    /** Change versus the comparison period, for example "-8.2%". */
    delta?: string;
    /**
     * Arrow direction for the delta. Inferred from a leading `+` or `-` in
     * `delta` when omitted.
     */
    direction?: KpiDirection;
    /**
     * Whether the change is good, bad or neutral for the business. This colors
     * the delta and is spoken ("improving", "worsening"); it does not decide the
     * arrow, since a falling handle time is good.
     */
    sentiment?: KpiSentiment;
    /** What the number covers, for example "All voice queues". */
    scope?: string;
    /** The period, for example "Last 7 days". */
    period?: string;
    /**
     * Status tint: `success`, `warning`, `critical` or `neutral`. The tint is
     * paired with a status word (see `statusLabel`) so color is never alone.
     */
    status?: KpiStatus;
    /** Text for the status chip. Defaults to "On target", "At risk", "Off target". */
    statusLabel?: string;
    /** Trend data for an inline `Sparkline`, oldest first. */
    series?: number[];
    /** Accent for the sparkline. */
    tone?: AccentColor;
    /** Leading icon node. */
    icon?: ReactNode;
    /** Shows an edit control and handles it. Omit to hide. */
    onEdit?: () => void;
    /** Shows a remove control and handles it. Omit to hide. */
    onRemove?: () => void;
    /** Skeleton in place of the value. */
    loading?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * A KPI tile: label, big value, delta, scope, period and an optional status
 * tint and trend line. Also covers Lyra's Stat.
 *
 * Lynn-designed additions
 * (sparkline, warning status, loading) are not yet validated against product
 * designs. The delta carries an arrow and a spoken sentiment, and the tint
 * comes with a status chip, so meaning never rides on color alone.
 *
 * Usage: always give a `scope` and `period` so the number can be trusted, set
 * `sentiment` from the business meaning of the change (a drop in wait time is
 * `good`), and lay tiles out in a CSS grid of equal columns. Use `series` for a
 * trend and `loading` while the value is in flight.
 *
 * Don't: don't use the status tint alone to say good or bad, and don't put
 * more than one headline number in a tile. Don't pass a `value` you have not
 * formatted; the tile prints exactly what it is given.
 */
export declare function KpiTile(props: KpiTileProps): import("react").JSX.Element;
