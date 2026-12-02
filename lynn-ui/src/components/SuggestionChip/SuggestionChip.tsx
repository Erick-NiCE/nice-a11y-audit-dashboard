import type { CSSProperties, ReactNode } from 'react';

export interface SuggestionChipProps {
  /** The suggested question or action text. It is exactly what will be asked. */
  children: ReactNode;
  /** Called when the chip is chosen. */
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/suggestion-chip`
 *
 * A pill that suggests a question to ask, with a small gradient dot.
 *
 * Usage: under the `AskBar` and after an answer. Write the text as the person
 * would ask it, because choosing the chip sends that text unchanged.
 *
 * Don't: use it as navigation or as a filter (use `AttentionFeed`'s filter
 * chips for that), and don't let a chip run an action that changes data: it
 * is a question, not a command.
 */
export function SuggestionChip(props: SuggestionChipProps) {
  const { children, onClick, disabled = false, className, style } = props;
  const classes = ['lynn-ai-chip', className].filter(Boolean).join(' ');
  return (
    <button
      type="button"
      className={classes}
      style={style}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="lynn-ai-chip-dot" aria-hidden="true" />
      <span>{children}</span>
    </button>
  );
}
