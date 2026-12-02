import { forwardRef } from 'react';
import type { CSSProperties, Ref, MouseEventHandler, ReactNode } from 'react';
import { IconExternalLink, cx } from '../Overlay/overlayKit.js';

export type LinkVariant = 'inline' | 'standalone' | 'subtle';

export interface LinkProps {
  children: ReactNode;
  /** Destination. Without it (and with `onClick`) a real `<button>` renders. */
  href?: string;
  /**
   * `inline` (default) is underlined body-text link. `standalone` is a
   * stronger, un-underlined link for a link on its own line, underlined on
   * hover. `subtle` keeps the surrounding text colour and underlines.
   */
  variant?: LinkVariant;
  /**
   * Opens in a new tab. Adds `rel="noopener noreferrer"`, an external-link
   * icon, and a screen-reader note. Also inferred from an absolute `http`
   * URL on another origin unless you pass `false`.
   */
  external?: boolean;
  /** Leading icon node. */
  icon?: ReactNode;
  /** Inert and announced as disabled. No navigation, not in the tab order. */
  disabled?: boolean;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}

function isExternalUrl(href: string | undefined): boolean {
  if (!href || !/^https?:\/\//i.test(href)) return false;
  if (typeof window === 'undefined') return true;
  try {
    return new URL(href).origin !== window.location.origin;
  } catch {
    return false;
  }
}

/**
 * A text link.
 *
 * A real `<a>` when it has an `href`, a real `<button>` when it only has an
 * `onClick` (an action that looks like a link), so semantics are never faked
 * with `role`. The focus ring is always visible. A disabled link drops its
 * `href` and sets `aria-disabled`. The underline is the non-colour cue, in
 * every variant.
 *
 * Usage: use `inline` inside a sentence, `standalone` for a "Read the docs"
 * line on its own, `subtle` where the link colour would fight the content.
 * Write link text that makes sense out of context ("Release notes", not
 * "click here"). External destinations get `target`, `rel`, the icon and the
 * screen-reader note for free.
 *
 * Don't: don't use `Link` for a primary action (that is `Button`), don't
 * wrap it around block content, and don't use `onClick` with a `href` to
 * fake navigation; routers should render their own anchor with `className`.
 */
export const Link = forwardRef<HTMLElement, LinkProps>(function Link(props, ref) {
  const {
    children,
    href,
    variant = 'inline',
    external,
    icon,
    disabled = false,
    target,
    rel,
    onClick,
    'aria-label': ariaLabel,
    className,
    style,
  } = props;

  const isExternal = external ?? isExternalUrl(href);
  const classes = cx(
    'lynn-link',
    `lynn-link-${variant}`,
    disabled && 'lynn-link-disabled',
    className,
  );

  const body = (
    <>
      {icon != null ? (
        <span className="lynn-link-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="lynn-link-text">{children}</span>
      {isExternal ? (
        <>
          <span className="lynn-link-external" aria-hidden="true">
            <IconExternalLink size={12} />
          </span>
          <span className="lynn-link-sr">(opens in a new tab)</span>
        </>
      ) : null}
    </>
  );

  if (href == null && onClick != null) {
    return (
      <button
        ref={ref as Ref<HTMLButtonElement>}
        type="button"
        className={classes}
        style={style}
        disabled={disabled}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {body}
      </button>
    );
  }

  return (
    <a
      ref={ref as Ref<HTMLAnchorElement>}
      className={classes}
      style={style}
      href={disabled ? undefined : href}
      target={isExternal ? (target ?? '_blank') : target}
      rel={isExternal ? (rel ?? 'noopener noreferrer') : rel}
      onClick={disabled ? (e) => e.preventDefault() : onClick}
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel}
    >
      {body}
    </a>
  );
});
