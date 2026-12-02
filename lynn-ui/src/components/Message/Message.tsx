import type { CSSProperties, ReactNode } from 'react';
import { AiLabel } from '../AiLabel/AiLabel.js';

export interface MessageProps {
  /** `user` is a right-aligned bubble; `assistant` is the AI response with its label. */
  role: 'user' | 'assistant';
  /** The content. For assistant turns usually `ReasoningSection`, `StreamingText`, `SourceChips` and `FeedbackBar`. */
  children: ReactNode;
  /** True while the assistant turn is still being written: marks the turn `aria-busy` and shimmers its label. */
  streaming?: boolean;
  /** Label next to the sparkle on assistant turns. Defaults to "AI". */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/message`
 *
 * One turn in a conversation. User turns are
 * a bubble of plain text; assistant turns are labeled as AI automatically
 * with `AiLabel`.
 *
 * Usage: render turns in a list (a `ul` or a `div role="log"` that you own)
 * and compose the assistant body from the other ai components.
 *
 * Don't: render an assistant turn without its label, or put a user turn in
 * the assistant style. Both are what tell a reader who wrote what.
 */
export function Message(props: MessageProps) {
  const { role, children, streaming = false, label = 'AI', className, style } = props;
  const classes = ['lynn-ai-msg', `lynn-ai-msg-${role}`, className].filter(Boolean).join(' ');
  return (
    <div
      className={classes}
      style={style}
      role="group"
      aria-label={role === 'user' ? 'Your message' : 'Assistant message'}
      aria-busy={role === 'assistant' && streaming ? true : undefined}
    >
      {role === 'assistant' ? <AiLabel shimmer={streaming}>{label}</AiLabel> : null}
      <div className="lynn-ai-msg-body">{children}</div>
    </div>
  );
}
