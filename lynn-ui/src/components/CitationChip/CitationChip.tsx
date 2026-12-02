import type { CSSProperties, ReactNode } from 'react';
import { AiIconPlay } from '../AiLabel/aiIcons.js';

export interface CitationChipProps {
  /** How many items (conversations, documents, plays) the claim rests on. */
  count: number;
  /** Noun for the count, used in the accessible name ("3 conversations"). */
  noun?: string;
  /** Called when the chip is activated, to open the evidence. */
  onClick?: () => void;
  /** Replace the default play glyph. Decorative: the name comes from `count` and `noun`. */
  icon?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/citation-chip`
 *
 * A small inline chip with an icon and a count that marks the evidence behind
 * a sentence.
 *
 * Usage: place it right after the claim it supports, and give it `onClick`
 * so it opens the underlying items. `noun` makes the accessible name read
 * "3 conversations" instead of "3 sources".
 *
 * Don't: use it for decoration, or leave `onClick` unset when evidence
 * exists. A citation that cannot be opened is just a number.
 */
export function CitationChip(props: CitationChipProps) {
  const { count, noun = 'sources', onClick, icon, className, style } = props;
  const classes = ['lynn-ai-cite', className].filter(Boolean).join(' ');
  return (
    <button
      type="button"
      className={classes}
      style={style}
      onClick={onClick}
      aria-label={`${count} ${noun}`}
    >
      <span className="lynn-ai-cite-icon" aria-hidden="true">
        {icon ?? <AiIconPlay size={9} />}
      </span>
      <span aria-hidden="true">{count}</span>
    </button>
  );
}
