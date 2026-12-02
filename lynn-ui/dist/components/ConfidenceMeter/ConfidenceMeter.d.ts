import type { CSSProperties } from 'react';
export type ConfidenceLevel = 'low' | 'medium' | 'high';
export interface ConfidenceMeterProps {
    /** How sure the AI is, from 0 to 1. */
    value: number;
    /** `bar` is a segmented bar (default). `ring` uses `GaugeRing`. */
    variant?: 'bar' | 'ring';
    /** Value at or above which confidence reads Medium. Defaults to 0.5. */
    mediumFrom?: number;
    /** Value at or above which confidence reads High. Defaults to 0.8. */
    highFrom?: number;
    /** Show the percentage next to the word. Defaults to true. */
    showValue?: boolean;
    /** One line on what the score rests on ("Based on 3 matching cases"). */
    basis?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/confidence-meter`
 *
 * How sure the AI is, as a word plus a bar or ring. Lynn-designed, not yet
 * validated against product designs: `GaugeRing` is a bounded score, not a
 * confidence statement, so this adds the Low/Medium/High reading and the
 * "what it rests on" line.
 *
 * The level is written out ("High confidence") and the segments are filled by
 * count, so it never relies on color. The meter has `role="meter"` with a
 * text value.
 *
 * Usage: next to an answer or a recommendation, with `basis` saying what the
 * score rests on. Tune `mediumFrom` and `highFrom` to your model's calibration.
 *
 * Don't: show a precise percentage as if it were calibrated when it is not
 * (set `showValue={false}`), or let a high score replace a way to check the
 * sources.
 */
export declare function ConfidenceMeter(props: ConfidenceMeterProps): import("react").JSX.Element;
