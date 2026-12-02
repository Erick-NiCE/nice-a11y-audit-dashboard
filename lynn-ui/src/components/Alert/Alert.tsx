import type { CSSProperties, ReactNode } from 'react';

/**
 * The five callout colors, named by intent rather than by hue so a caller
 * never has to know that "warning" is teal in Lynn.
 */
export type AlertVariant =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'purple';

export interface AlertProps {
  /** Callout body. */
  children: ReactNode;
  /**
   * `info` - blue.
   * `success` - emerald.
   * `warning` - teal (Lynn has no amber).
   * `danger` - coral.
   * `purple` - indigo.
   */
  variant?: AlertVariant;
  /** Leading glyph or icon node, e.g. `<IconBulb />` for an info tip. */
  icon?: ReactNode;
  /** Bold accent-colored first line. */
  title?: ReactNode;
  /**
   * The tighter scale (6px radius, 11px text) instead of the roomier
   * default.
   */
  compact?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * A tinted callout box.
 *
 * Icon on the left, text on the right, accent-tinted background with a
 * matching border.
 *
 * Usage: pick the `variant` by intent, never by hue - `warning` is teal here
 * because Lynn has no amber, and a caller who reasons in colors will pick the
 * wrong one. `title` is the bold accent-colored first clause; `compact` drops
 * to the tighter 6px/11px scale for a callout living inside another
 * card.
 *
 * Don't: don't use it for a transient confirmation - it has no dismiss, no
 * timer and no live-region role, so it is static page content; `useToast()` is
 * the component for "that worked". And don't put meaning only in `icon`: the
 * icon span is `aria-hidden`, so the sentence has to stand on its own.
 */
export function Alert(props: AlertProps) {
  const {
    children,
    variant = 'info',
    icon,
    title,
    compact = false,
    className,
    style,
  } = props;

  const classes = [
    'lynn-alert',
    `lynn-alert-${variant}`,
    compact ? 'lynn-alert-compact' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      {icon != null ? (
        <span className="lynn-alert-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <div className="lynn-alert-body">
        {title != null ? <strong className="lynn-alert-title">{title}</strong> : null}
        {children}
      </div>
    </div>
  );
}
