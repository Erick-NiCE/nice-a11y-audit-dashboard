import { createElement } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../Overlay/overlayKit.js';

export type EmptyStateSize = 'sm' | 'md' | 'lg';
export type EmptyStateTone = 'neutral' | 'info' | 'danger';

export interface EmptyStateProps {
  /** One short line that says what is missing: `No queues match these filters`. */
  title: ReactNode;
  /** One sentence on why, or what to do. No apology. */
  description?: ReactNode;
  /** An icon node, 20 to 28px. Decorative. */
  icon?: ReactNode;
  /** The next step: one or two `Button`s. */
  children?: ReactNode;
  /** `sm` for inside a card or table, `md` (default), `lg` for a whole page. */
  size?: EmptyStateSize;
  /**
   * `neutral` (default) for empty and no-results. `info` for a first-run
   * invitation. `danger` for a load failure.
   */
  tone?: EmptyStateTone;
  /** Heading level for the title. Default 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /**
   * Live-region role. `status` (default) is announced politely when it
   * appears, right for a result that just changed to empty. Use `alert` for
   * a failure, and `none` for a static first-run screen that is already there
   * when the page loads.
   */
  role?: 'status' | 'alert' | 'none';
  className?: string;
  style?: CSSProperties;
}

/**
 * The empty, no-results and error state: an icon, a title that says what is
 * missing, one sentence of help, and the next action.
 *
 * Covers Lyra's empty-state pattern and Agentic's EmptyState. Centred in its
 * container, with no fixed height: give the parent the height you want (a
 * table body, a card, a page).
 *
 * Usage: name the thing that is missing, say why in a sentence, and offer
 * the one action that fixes it (a "Clear filters" button for no-results, a
 * "Create" button for first-run, "Try again" for a failure). Match `tone` to
 * the cause and `role` to whether the state just appeared.
 *
 * Don't: don't apologise ("Sorry, nothing here"), don't stack more than two
 * actions, and don't use it for a loading state (use `Skeleton` or
 * `Spinner`). To cover a region with a state over live content, use
 * `InfoOverlay`.
 */
export function EmptyState(props: EmptyStateProps) {
  const {
    title,
    description,
    icon,
    children,
    size = 'md',
    tone = 'neutral',
    headingLevel = 2,
    role = 'status',
    className,
    style,
  } = props;

  return (
    <div
      className={cx('lynn-empty', `lynn-empty-${size}`, `lynn-empty-${tone}`, className)}
      style={style}
      role={role === 'none' ? undefined : role}
    >
      {icon != null ? (
        <span className="lynn-empty-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {createElement(`h${headingLevel}`, { className: 'lynn-empty-title' }, title)}
      {description != null ? <p className="lynn-empty-description">{description}</p> : null}
      {children != null ? <div className="lynn-empty-actions">{children}</div> : null}
    </div>
  );
}
