import type { CSSProperties, ReactNode } from 'react';
import { Badge } from '../Badge/Badge.js';
import { Button } from '../Button/Button.js';
import { Reveal } from '../Reveal/Reveal.js';
import type { AccentColor } from '../../tokens/tokens.js';

export type AttentionCategory = 'signal' | 'automate' | 'improve' | 'knowledge';

export interface AttentionItemProps {
  /** SIGNAL (something changed), AUTOMATE (a task to hand off), IMPROVE (a quality gain), KNOWLEDGE (a content gap). */
  category: AttentionCategory;
  /** The one-sentence finding. */
  children: ReactNode;
  /** Label of the action, for example "Investigate". */
  actionLabel: string;
  /** Called when the action is activated. */
  onAction?: () => void;
  /** Fade the row in with `Reveal`. Use it for items that arrive after first paint. */
  reveal?: boolean;
  /** Stagger position for `reveal`. */
  index?: number;
  className?: string;
  style?: CSSProperties;
}

const CATEGORY: Record<AttentionCategory, { label: string; tone: AccentColor }> = {
  signal: { label: 'Signal', tone: 'blue' },
  automate: { label: 'Automate', tone: 'lynn' },
  improve: { label: 'Improve', tone: 'emerald' },
  knowledge: { label: 'Knowledge', tone: 'teal' },
};

/**
 * `lynn/ai/attention-item`
 *
 * One row of the attention feed: a category badge, one sentence and one
 * action. The category is a word in a `Badge`, so color is never the only
 * cue.
 *
 * Usage: inside `AttentionFeed`. Keep the sentence to a single finding. Set
 * `reveal` on rows that arrive after the page has loaded.
 *
 * Don't: add a second action to one row, or invent categories beyond the
 * four. The feed's filters count on exactly these.
 */
export function AttentionItem(props: AttentionItemProps) {
  const { category, children, actionLabel, onAction, reveal = false, index, className, style } = props;
  const cat = CATEGORY[category];
  const classes = ['lynn-ai-attn', className].filter(Boolean).join(' ');

  const row = (
    <div className="lynn-ai-attn-row">
      <span className="lynn-ai-attn-tag">
        <Badge tone={cat.tone} bordered>
          {cat.label}
        </Badge>
      </span>
      <span className="lynn-ai-attn-text">{children}</span>
      <Button variant="ghost" onClick={onAction} className="lynn-ai-attn-action">
        {actionLabel}
      </Button>
    </div>
  );

  return (
    <li className={classes} style={style} data-category={category}>
      {reveal ? <Reveal index={index}>{row}</Reveal> : row}
    </li>
  );
}
