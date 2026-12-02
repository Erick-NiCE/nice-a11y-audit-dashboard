import type { CSSProperties } from 'react';

/** The three sizes: 14px, 22px and 36px. */
export type AvatarSize = 'xs' | 'sm' | 'lg';

export interface AvatarProps {
  /** One or two letters, e.g. `EM`. */
  initials: string;
  /**
   * `xs` - 14px, for use inside a chip.
   * `sm` - 22px, for an assignee stack.
   * `lg` - 36px, for a people list.
   */
  size?: AvatarSize;
  /**
   * Blue-to-indigo gradient fill with white initials instead of the flat
   * tinted disc. Defaults on at `lg` and off below it.
   */
  gradient?: boolean;
  /**
   * Full name behind the initials. Set it and the avatar announces that name
   * instead of spelling the initials out.
   */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * A round initials disc.
 *
 * Usage: pass `ariaLabel` with the person's full name whenever the initials
 * stand for someone - it switches the span to `role="img"` and stops a screen
 * reader spelling out "E, M". Leave `gradient` unset and it follows the
 * size: filled at `lg`, flat below it. Use `sm` for assignee stacks and `xs`
 * inside chips.
 *
 * Don't: don't pass more than two characters - all three sizes are fixed
 * 14/22/36px discs with no overflow handling, so a third letter clips. And
 * don't use it as a decorative shape with no name: without `ariaLabel` the
 * initials are read out literally, letter by letter.
 */
export function Avatar(props: AvatarProps) {
  const { initials, size = 'sm', gradient, ariaLabel, className, style } = props;

  const filled = gradient ?? size === 'lg';

  const classes = [
    'lynn-avatar',
    `lynn-avatar-${size}`,
    filled ? 'lynn-avatar-gradient' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={classes}
      style={style}
      role={ariaLabel != null ? 'img' : undefined}
      aria-label={ariaLabel}
    >
      {ariaLabel != null ? (
        <span aria-hidden="true">{initials}</span>
      ) : (
        initials
      )}
    </span>
  );
}
