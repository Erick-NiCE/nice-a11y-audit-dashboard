import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '../Avatar/Avatar.js';
import { Button } from '../Button/Button.js';
import { AiIconArrowRight, AiIconRobot } from '../AiLabel/aiIcons.js';

export type HandoffDirection = 'agent-to-human' | 'human-to-agent';
export type HandoffStatus = 'requested' | 'waiting' | 'connected';

export interface HandoffBannerProps {
  /** Which way the conversation is moving. */
  direction?: HandoffDirection;
  /** `requested`: the agent is asking to hand off. `waiting`: queued for a person. `connected`: the person has joined. */
  status?: HandoffStatus;
  /** The person's name, once known. */
  personName?: string;
  /** Initials for the person's avatar. Derived from `personName` when omitted. */
  personInitials?: string;
  /** Why the agent is handing off, in one sentence. */
  reason?: ReactNode;
  /** Label of the primary action. Shown while `requested`. Omit to hide it. */
  actionLabel?: string;
  /** Called when the primary action is pressed. */
  onAction?: () => void;
  /** Called when cancel is pressed. Omit to hide it. Shown while `requested` or `waiting`. */
  onCancel?: () => void;
  className?: string;
  style?: CSSProperties;
}

function initialsOf(name?: string): string {
  if (!name) return '?';
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join('');
}

/**
 * `lynn/ai/handoff-banner`
 *
 * A banner for passing a conversation between an agent and a person. It
 * shows who is handing to whom and the current step: requested, waiting,
 * connected. Lynn-designed, not yet validated against product designs:
 * Agentic has no design for handoff.
 *
 * The text always names the state and both sides, so nothing depends on the
 * avatars or the arrow. It is a polite `role="status"` region so a change
 * from "waiting" to "connected" is announced.
 *
 * Usage: put it at the top of the conversation while a handoff is in flight.
 * Move `status` forward from your own state; use `reason` to say why.
 *
 * Don't: hand off silently, or use it for a plain notification (use `Alert`).
 */
export function HandoffBanner(props: HandoffBannerProps) {
  const {
    direction = 'agent-to-human',
    status = 'requested',
    personName,
    personInitials,
    reason,
    actionLabel,
    onAction,
    onCancel,
    className,
    style,
  } = props;

  const toHuman = direction === 'agent-to-human';
  const who = personName ?? 'a person';

  let heading: string;
  if (toHuman) {
    heading =
      status === 'requested'
        ? `The agent wants to hand this to ${who}`
        : status === 'waiting'
          ? `Waiting for ${who} to join`
          : `${personName ?? 'A person'} has joined`;
  } else {
    heading =
      status === 'requested'
        ? `${personName ?? 'A person'} wants to hand this back to the agent`
        : status === 'waiting'
          ? 'Passing back to the agent'
          : 'The agent is back on this conversation';
  }

  const classes = ['lynn-ai-handoff', 'lynn-ai-panel', `lynn-ai-handoff-${status}`, className]
    .filter(Boolean)
    .join(' ');

  const agent = (
    <span className="lynn-ai-handoff-agent" role="img" aria-label="Agent">
      <AiIconRobot size={16} />
    </span>
  );
  const person = (
    <Avatar initials={personInitials ?? initialsOf(personName)} size="lg" gradient ariaLabel={personName ?? 'Person'} />
  );

  return (
    <div className={classes} style={style} role="status">
      <span className="lynn-ai-handoff-parties">
        {toHuman ? agent : person}
        <span className="lynn-ai-handoff-arrow" aria-hidden="true">
          <AiIconArrowRight size={16} />
        </span>
        {toHuman ? person : agent}
      </span>
      <div className="lynn-ai-handoff-text">
        <strong className="lynn-ai-handoff-title">{heading}</strong>
        {reason ? <span className="lynn-ai-handoff-reason">{reason}</span> : null}
      </div>
      <div className="lynn-ai-handoff-actions">
        {status === 'requested' && actionLabel ? (
          <Button variant="primary" magnetic={false} onClick={onAction} className="lynn-ai-handoff-btn">
            {actionLabel}
          </Button>
        ) : null}
        {status !== 'connected' && onCancel ? (
          <Button variant="secondary" onClick={onCancel} className="lynn-ai-handoff-btn">
            Cancel
          </Button>
        ) : null}
      </div>
    </div>
  );
}
