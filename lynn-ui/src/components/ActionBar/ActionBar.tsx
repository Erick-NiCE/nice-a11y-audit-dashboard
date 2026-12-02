import { useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { IconX, cx, usePresence } from '../Overlay/overlayKit.js';

export type ActionBarPosition = 'inline' | 'floating';
export type ActionBarTone = 'default' | 'info' | 'success' | 'danger';

export interface ActionBarProps {
  /** Whether the bar is shown. Controlled. */
  open: boolean;
  /** What is happening or selected, e.g. `3 items selected` or `Exporting`. */
  message: ReactNode;
  /** The bar's buttons, usually one or two `Button`s. */
  actions?: ReactNode;
  /** Adds a dismiss X. Fired by that button only. */
  onDismiss?: () => void;
  /**
   * `inline` (default) flows with the page. `floating` pins the bar to the
   * bottom centre of the viewport (`position: fixed`), above the page.
   */
  position?: ActionBarPosition;
  /** Accent edge. `default` is neutral. */
  tone?: ActionBarTone;
  /** Accessible name of the landmark. Default `Actions`. */
  ariaLabel?: string;
  /**
   * Text announced to screen readers when the bar appears or its message
   * changes, if different from the visible `message` (which is usually
   * announced as is). Rendered in an always-mounted polite live region.
   */
  liveMessage?: string;
  dismissLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * A bar for a contextual, temporary set of actions: bulk selection, a running
 * job with a Stop button, an unsaved-changes strip.
 *
 * It is a `role="region"` with a label. The message is also written to an
 * always-mounted `aria-live="polite"` region (a live region added at the same
 * moment as its text is often missed), so it is announced when the bar opens
 * and whenever the message changes. Enter and exit are a slide and fade, and
 * instant under `prefers-reduced-motion`.
 *
 * Usage: drive `open` from the state that makes the bar relevant (a selection
 * count above zero). Keep `message` short and factual, and the actions to the
 * one or two that act on it. Use `floating` over long scrolling lists.
 *
 * Don't: don't use it for a transient confirmation (use `useToast`), or for
 * a persistent page toolbar. Don't put a form in it. Don't leave a floating
 * bar covering the last rows of a list without bottom padding on the list.
 */
export function ActionBar(props: ActionBarProps) {
  const {
    open,
    message,
    actions,
    onDismiss,
    position = 'inline',
    tone = 'default',
    ariaLabel = 'Actions',
    liveMessage,
    dismissLabel = 'Dismiss',
    className,
    style,
  } = props;
  const { mounted, shown } = usePresence(open, 220);
  const liveId = useId();

  return (
    <>
      {mounted ? (
        <div
          role="region"
          aria-label={ariaLabel}
          className={cx(
            'lynn-actionbar',
            `lynn-actionbar-${position}`,
            `lynn-actionbar-${tone}`,
            className,
          )}
          style={style}
          data-state={shown ? 'open' : 'closed'}
        >
          <div className="lynn-actionbar-message">{message}</div>
          {actions != null ? <div className="lynn-actionbar-actions">{actions}</div> : null}
          {onDismiss ? (
            <button
              type="button"
              className="lynn-overlay-close lynn-actionbar-dismiss"
              aria-label={dismissLabel}
              onClick={onDismiss}
            >
              <IconX size={14} />
            </button>
          ) : null}
        </div>
      ) : null}
      <div id={liveId} className="lynn-actionbar-live" aria-live="polite" role="status">
        {open ? (liveMessage ?? (typeof message === 'string' ? message : '')) : ''}
      </div>
    </>
  );
}
