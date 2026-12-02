import type { CSSProperties } from 'react';
import { SuggestionChip } from '../SuggestionChip/SuggestionChip.js';

export interface FollowUpChipsProps {
  /** The suggested follow-up questions. Two or three. */
  suggestions: string[];
  /** Called with the chosen suggestion text. */
  onSelect: (text: string) => void;
  /** Accessible name of the group. Defaults to "Suggested follow-ups". */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/follow-up-chips`
 *
 * Follow-up questions offered after an answer, as a labeled group of
 * `SuggestionChip`s.
 *
 * Usage: two or three, phrased the way the person would ask them, shown once
 * the answer has finished streaming.
 *
 * Don't: offer more than four, or use them for actions that change data.
 */
export function FollowUpChips(props: FollowUpChipsProps) {
  const {
    suggestions,
    onSelect,
    ariaLabel = 'Suggested follow-ups',
    className,
    style,
  } = props;
  const classes = ['lynn-ai-followups', className].filter(Boolean).join(' ');
  return (
    <div className={classes} style={style} role="group" aria-label={ariaLabel}>
      {suggestions.map((text) => (
        <SuggestionChip key={text} onClick={() => onSelect(text)}>
          {text}
        </SuggestionChip>
      ))}
    </div>
  );
}
