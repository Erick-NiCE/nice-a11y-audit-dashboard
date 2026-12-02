import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AiIconUndo, AiIconX } from '../AiLabel/aiIcons.js';
import { Button } from '../Button/Button.js';

export interface UndoBarProps {
  /** What the agent did ("Moved 12 conversations to Archive"). */
  message: ReactNode;
  /** Called when Undo is pressed. */
  onUndo: () => void;
  /** Called when the bar is dismissed, or when the window runs out (see `onExpire`). */
  onDismiss?: () => void;
  /** Called when `duration` runs out with no undo. The change then stands. */
  onExpire?: () => void;
  /** How long the undo window stays open, in ms. 0 keeps it open until dismissed. Defaults to 10000. */
  duration?: number;
  /** Label of the undo button. Defaults to "Undo". */
  undoLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/undo-bar`
 *
 * Reverts something an agent just did: a message, an Undo button and a
 * shrinking window. Lynn-designed, not yet validated against product designs:
 * Agentic's `FeedbackBar` has no undo.
 *
 * The window pauses while the pointer or keyboard focus is inside, so nobody
 * loses the chance to undo mid-reach, and `duration={0}` makes it permanent
 * until dismissed. It is a polite `role="status"` region, so the message is
 * announced when it appears. The time left is shown as a bar, and with reduced
 * motion the bar is held still.
 *
 * Usage: render it right after the agent acts on something reversible, and
 * wire `onUndo` to a real revert. Unmount it from `onDismiss` and `onExpire`.
 *
 * Don't: use it as a stand-in for `ApprovalGate` on a hard-to-reverse action,
 * or let `duration` get so short that a keyboard user cannot reach Undo.
 */
export function UndoBar(props: UndoBarProps) {
  const {
    message,
    onUndo,
    onDismiss,
    onExpire,
    duration = 10000,
    undoLabel = 'Undo',
    className,
    style,
  } = props;

  const [paused, setPaused] = useState(false);
  const [left, setLeft] = useState(duration);
  const expire = useRef(onExpire);
  const dismiss = useRef(onDismiss);
  expire.current = onExpire;
  dismiss.current = onDismiss;

  useEffect(() => {
    if (duration <= 0 || paused) return;
    const started = performance.now();
    const base = left;
    const id = window.setInterval(() => {
      const remaining = base - (performance.now() - started);
      if (remaining <= 0) {
        window.clearInterval(id);
        setLeft(0);
        expire.current?.();
        dismiss.current?.();
      } else {
        setLeft(remaining);
      }
    }, 100);
    return () => window.clearInterval(id);
    // `left` is read once at the moment a pause ends; it is deliberately not a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, paused]);

  const classes = ['lynn-ai-undo', 'lynn-ai-panel', className].filter(Boolean).join(' ');
  const pct = duration > 0 ? Math.max(0, Math.min(100, (left / duration) * 100)) : 100;

  return (
    <div
      className={classes}
      style={style}
      role="status"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <span className="lynn-ai-undo-message">{message}</span>
      <Button variant="secondary" icon={<AiIconUndo size={14} />} onClick={onUndo} className="lynn-ai-undo-btn">
        {undoLabel}
      </Button>
      {onDismiss ? (
        <button type="button" className="lynn-ai-iconbtn" aria-label="Dismiss" onClick={onDismiss}>
          <AiIconX size={14} />
        </button>
      ) : null}
      {duration > 0 ? (
        <span className="lynn-ai-undo-timer" aria-hidden="true">
          <span className="lynn-ai-undo-timer-fill" style={{ width: `${pct}%` }} />
        </span>
      ) : null}
    </div>
  );
}
