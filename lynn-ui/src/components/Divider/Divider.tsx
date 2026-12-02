import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../Overlay/overlayKit.js';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerSpacing = 'none' | 'sm' | 'md' | 'lg';

export interface DividerProps {
  /** `horizontal` (default) is an `<hr>`; `vertical` needs a flex parent with a height. */
  orientation?: DividerOrientation;
  /** Text centred on the line (horizontal only), e.g. `or`. */
  label?: ReactNode;
  /** Space on both sides of the line. Default `md`. */
  spacing?: DividerSpacing;
  /** Fainter hairline for dense lists. */
  subtle?: boolean;
  /**
   * Purely visual: hides it from assistive tech. Default false, since a
   * divider usually marks a real change of group and the semantic `separator`
   * helps screen reader users.
   */
  decorative?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * A line that separates groups of content.
 *
 * A native `<hr>` for the plain horizontal case; a `role="separator"` element
 * for the vertical and labelled cases (an `<hr>` cannot hold a label).
 *
 * Usage: use it between groups in a toolbar, a menu-like list, or a form
 * section. `label="or"` for an alternative-paths break. Prefer spacing and
 * headings for ordinary section breaks; add a Divider where a line is the
 * clearest signal.
 *
 * Don't: don't stack a divider and a border on the same edge, and don't use
 * the label to carry information a heading should carry.
 */
export function Divider(props: DividerProps) {
  const {
    orientation = 'horizontal',
    label,
    spacing = 'md',
    subtle = false,
    decorative = false,
    className,
    style,
  } = props;

  const classes = cx(
    'lynn-divider',
    `lynn-divider-${orientation}`,
    `lynn-divider-space-${spacing}`,
    subtle && 'lynn-divider-subtle',
    label != null && orientation === 'horizontal' && 'lynn-divider-labelled',
    className,
  );

  if (orientation === 'horizontal' && label == null) {
    return (
      <hr
        className={classes}
        style={style}
        aria-hidden={decorative || undefined}
      />
    );
  }

  return (
    <div
      className={classes}
      style={style}
      role={decorative ? 'presentation' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
    >
      {orientation === 'horizontal' && label != null ? (
        <span className="lynn-divider-label">{label}</span>
      ) : null}
    </div>
  );
}
