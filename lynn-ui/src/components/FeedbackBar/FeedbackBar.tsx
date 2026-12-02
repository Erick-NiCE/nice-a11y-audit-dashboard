import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  AiIconCheck,
  AiIconCopy,
  AiIconRefresh,
  AiIconThumbDown,
  AiIconThumbUp,
} from '../AiLabel/aiIcons.js';

export type FeedbackRating = 'up' | 'down';

export interface FeedbackBarProps {
  /** Called when copy is pressed. The bar shows "Copied" for 2s afterwards. */
  onCopy?: () => void;
  /** Called when retry is pressed. Omit to hide the control. */
  onRetry?: () => void;
  /** Called with the new rating when a thumb is pressed. Omit to hide the thumbs. */
  onRate?: (rating: FeedbackRating) => void;
  /** Current rating. The caller owns it. */
  rating?: FeedbackRating | null;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/feedback-bar`
 *
 * Copy, retry and thumbs controls under an answer. Every control is a real `button` with a name, and the thumbs
 * are toggle buttons (`aria-pressed`), so the state is not carried by color.
 *
 * Usage: render it after the answer has finished streaming, and keep
 * `rating` in your state so the pressed thumb survives a re-render.
 *
 * Don't: show it while text is still arriving, or use it for undo: reverting
 * what an agent did is `UndoBar`.
 */
export function FeedbackBar(props: FeedbackBarProps) {
  const { onCopy, onRetry, onRate, rating = null, className, style } = props;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    onCopy?.();
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const classes = ['lynn-ai-feedback', className].filter(Boolean).join(' ');
  return (
    <div className={classes} style={style} role="group" aria-label="Response feedback">
      <button type="button" className="lynn-ai-iconbtn" aria-label="Copy response" onClick={copy}>
        {copied ? <AiIconCheck /> : <AiIconCopy />}
      </button>
      {onRetry ? (
        <button type="button" className="lynn-ai-iconbtn" aria-label="Retry response" onClick={onRetry}>
          <AiIconRefresh />
        </button>
      ) : null}
      {onRate ? (
        <>
          <button
            type="button"
            className="lynn-ai-iconbtn"
            aria-label="Good response"
            aria-pressed={rating === 'up'}
            onClick={() => onRate('up')}
          >
            <AiIconThumbUp />
          </button>
          <button
            type="button"
            className="lynn-ai-iconbtn"
            aria-label="Bad response"
            aria-pressed={rating === 'down'}
            onClick={() => onRate('down')}
          >
            <AiIconThumbDown />
          </button>
        </>
      ) : null}
      <span className="lynn-ai-feedback-status" role="status">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  );
}
