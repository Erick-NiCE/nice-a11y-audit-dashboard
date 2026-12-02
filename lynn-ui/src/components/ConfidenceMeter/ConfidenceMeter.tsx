import type { CSSProperties } from 'react';
import { GaugeRing } from '../GaugeRing/GaugeRing.js';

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

const WORD: Record<ConfidenceLevel, string> = {
  low: 'Low confidence',
  medium: 'Medium confidence',
  high: 'High confidence',
};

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
export function ConfidenceMeter(props: ConfidenceMeterProps) {
  const {
    value,
    variant = 'bar',
    mediumFrom = 0.5,
    highFrom = 0.8,
    showValue = true,
    basis,
    className,
    style,
  } = props;
  const v = Math.min(Math.max(value, 0), 1);
  const level: ConfidenceLevel = v >= highFrom ? 'high' : v >= mediumFrom ? 'medium' : 'low';
  const pct = Math.round(v * 100);
  const filled = level === 'high' ? 3 : level === 'medium' ? 2 : 1;
  const text = `${WORD[level]}${showValue ? `, ${pct}%` : ''}`;
  const classes = ['lynn-ai-conf', `lynn-ai-conf-${level}`, `lynn-ai-conf-${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      {variant === 'ring' ? (
        <GaugeRing
          value={pct}
          size={56}
          thickness={6}
          tone={level === 'high' ? 'emerald' : level === 'medium' ? 'blue' : 'coral'}
          ariaLabel={WORD[level]}
          format={() => `${pct}`}
        />
      ) : (
        <span
          className="lynn-ai-conf-bar"
          role="meter"
          aria-label="Confidence"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-valuetext={text}
        >
          {[1, 2, 3].map((n) => (
            <span key={n} className={n <= filled ? 'lynn-ai-conf-seg is-on' : 'lynn-ai-conf-seg'} />
          ))}
        </span>
      )}
      <span className="lynn-ai-conf-text">
        <strong className="lynn-ai-conf-word">
          {WORD[level]}
          {showValue ? <span className="lynn-ai-conf-pct"> {pct}%</span> : null}
        </strong>
        {basis ? <span className="lynn-ai-conf-basis">{basis}</span> : null}
      </span>
    </div>
  );
}
