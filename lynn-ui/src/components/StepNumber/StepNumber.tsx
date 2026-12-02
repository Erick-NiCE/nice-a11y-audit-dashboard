import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';

/**
 * The four numbered-circle diameters: 18px (`xs`), 28px (`sm`), 32px (`md`)
 * and 52px (`lg`).
 */
export type StepNumberSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * The three fill treatments, available at every size.
 *
 *   - `gradient` - a two-stop disc with a 4px glow ring.
 *   - `tint` - a 15%-accent disc with a 25%-accent hairline and accent
 *     numerals.
 *   - `solid` - a flat accent disc with white numerals.
 */
export type StepNumberFill = 'gradient' | 'tint' | 'solid';

export interface StepNumberProps {
  /** The step's number. Any node, so `1`, `'01'` or `<IconCheck />` all work. */
  n: ReactNode;
  /**
   * `xs` - 18px, `sm` - 28px, `md` - 32px, `lg` - 52px. Defaults to `lg`,
   * the flagship stepper badge, which is also what `Stepper` renders.
   */
  size?: StepNumberSize;
  /**
   * Accent the disc is built from. Defaults to `electric-blue`, so
   * `fill="gradient"` gives an `electric-blue -> indigo` badge.
   */
  color?: AccentColor;
  /** Fill treatment. Defaults to `gradient`. */
  fill?: StepNumberFill;
  className?: string;
  style?: CSSProperties;
}

/**
 * A numbered circle.
 *
 * The shared atom behind `Stepper`'s badges, and usable on its own for any
 * numbered-circle list: the same disc at a different diameter and fill.
 *
 * Decorative by default: the number is a visual index that the surrounding
 * ordered list or step title already conveys, so it is hidden from assistive
 * tech rather than read out twice.
 *
 * Usage: the defaults (`size="lg"`, `fill="gradient"`, `color="electric-blue"`)
 * give the flagship 52px gradient badge, which is also what
 * `Stepper` renders. Drop to `tint` at `xs`/`sm`/`md` for lighter inline
 * numbered lists, or `solid` for a flat disc. `n` is a node, so `'01'` and `<IconCheck />` work as well as `3`.
 *
 * Don't: don't let it be the only place the order lives - the span is
 * `aria-hidden`, so a bare row of these is an unordered list to a screen
 * reader; put the steps in an `<ol>` (which is what `Stepper` does) or say the
 * number in the title. And don't mix `fill` values within one list: the three
 * treatments read as three different kinds of step.
 */
export function StepNumber(props: StepNumberProps) {
  const {
    n,
    size = 'lg',
    color = 'electric-blue',
    fill = 'gradient',
    className,
    style,
  } = props;

  const classes = [
    'lynn-step-number',
    `lynn-step-number-${size}`,
    `lynn-step-number-${fill}`,
    `lynn-step-number-color-${color}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} style={style} aria-hidden="true">
      {n}
    </span>
  );
}
