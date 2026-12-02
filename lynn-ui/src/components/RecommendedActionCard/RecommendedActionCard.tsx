import type { CSSProperties } from 'react';
import { Badge } from '../Badge/Badge.js';
import { Button } from '../Button/Button.js';

export interface RecommendedActionCardProps {
  /** The recommendation, written as an action ("Automate password-reset calls"). */
  title: string;
  /** Why, in one or two sentences. */
  body?: string;
  /** The value of acting, for example "Save 4.2 hrs/week". Shown as a chip. */
  value?: string;
  /** Label of the one primary action. */
  actionLabel: string;
  /** Called when the action is activated. It only reports: it never runs the action itself. */
  onAction?: () => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/recommended-action-card`
 *
 * A recommendation with its value chip and one primary action.
 *
 * Usage: inside `AiBriefingCard`, or alone on an opportunities page. One
 * clear action only. When the action changes data, route `onAction` through
 * `ApprovalGate` so a person confirms it.
 *
 * Don't: let the button perform a consequential action by itself. The card
 * reports `onAction` and nothing more; the gate is `ApprovalGate`.
 */
export function RecommendedActionCard(props: RecommendedActionCardProps) {
  const { title, body, value, actionLabel, onAction, className, style } = props;
  const classes = ['lynn-ai-reco', className].filter(Boolean).join(' ');
  return (
    <article className={classes} style={style}>
      <div className="lynn-ai-reco-main">
        <h4 className="lynn-ai-reco-title">{title}</h4>
        {body ? <p className="lynn-ai-reco-body">{body}</p> : null}
        {value ? (
          <Badge tone="emerald" bordered>
            {value}
          </Badge>
        ) : null}
      </div>
      <Button variant="primary" magnetic={false} onClick={onAction} className="lynn-ai-reco-action">
        {actionLabel}
      </Button>
    </article>
  );
}
