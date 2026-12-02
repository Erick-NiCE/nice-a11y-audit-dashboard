import { useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AiIconAlert, AiIconChevronDown, AiIconChevronRight } from '../AiLabel/aiIcons.js';
import { Button } from '../Button/Button.js';

export type AgentErrorKind = 'failed' | 'refused' | 'blocked' | 'timeout';

export interface AgentErrorProps {
  /** `failed`: something broke. `refused`: the agent will not do it. `blocked`: it lacks access. `timeout`: it took too long. */
  kind?: AgentErrorKind;
  /** What happened, as a plain sentence. Overrides the default for `kind`. */
  title?: string;
  /** What it means for the person and what to do next. */
  children?: ReactNode;
  /** Technical detail (a message, a request id). Collapsed behind "Details". */
  details?: string;
  /** Label of the retry action. Omit to hide it. Not shown for `refused`. */
  retryLabel?: string;
  /** Called when retry is pressed. */
  onRetry?: () => void;
  /** Label of a second action, for example "Contact support". */
  secondaryLabel?: string;
  /** Called when the second action is pressed. */
  onSecondary?: () => void;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_TITLE: Record<AgentErrorKind, string> = {
  failed: 'The agent could not finish this',
  refused: 'The agent will not do this',
  blocked: 'The agent does not have access',
  timeout: 'This took too long',
};

/**
 * `lynn/ai/agent-error`
 *
 * A failure or refusal in an AI surface: what happened, what it means, and
 * what to do. Lynn-designed, not yet validated against product designs:
 * `EmptyState` is for empty data, not failure.
 *
 * It is `role="alert"`, so it is announced as soon as it appears. The kind
 * is a word in the heading and an icon, never color alone, and technical
 * detail sits behind a real disclosure button.
 *
 * Usage: in place of the answer where the answer would have been. Say what
 * the person can do; offer retry for `failed` and `timeout`, and a route to a
 * human for `refused` and `blocked`.
 *
 * Don't: show a raw stack trace as the message (use `details`), blame the
 * person, or offer retry on a refusal: the same request will be refused again.
 */
export function AgentError(props: AgentErrorProps) {
  const {
    kind = 'failed',
    title,
    children,
    details,
    retryLabel,
    onRetry,
    secondaryLabel,
    onSecondary,
    className,
    style,
  } = props;
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const classes = ['lynn-ai-error', 'lynn-ai-panel', `lynn-ai-error-${kind}`, className]
    .filter(Boolean)
    .join(' ');
  const canRetry = retryLabel && kind !== 'refused';

  return (
    <div className={classes} style={style} role="alert">
      <span className="lynn-ai-error-icon" aria-hidden="true">
        <AiIconAlert size={20} />
      </span>
      <div className="lynn-ai-error-main">
        <h4 className="lynn-ai-error-title">{title ?? DEFAULT_TITLE[kind]}</h4>
        {children ? <div className="lynn-ai-error-body">{children}</div> : null}
        {details ? (
          <>
            <button
              type="button"
              className="lynn-ai-toggle lynn-ai-error-toggle"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <AiIconChevronDown size={14} /> : <AiIconChevronRight size={14} />}
              Details
            </button>
            <pre id={detailsId} className="lynn-ai-mono" hidden={!open}>
              {details}
            </pre>
          </>
        ) : null}
        {canRetry || (secondaryLabel && onSecondary) ? (
          <div className="lynn-ai-error-actions">
            {canRetry ? (
              <Button variant="primary" magnetic={false} onClick={onRetry} className="lynn-ai-error-btn">
                {retryLabel}
              </Button>
            ) : null}
            {secondaryLabel && onSecondary ? (
              <Button variant="secondary" onClick={onSecondary} className="lynn-ai-error-btn">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
