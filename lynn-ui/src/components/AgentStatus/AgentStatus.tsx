import type { CSSProperties, ReactNode } from 'react';
import { PulseDot } from '../PulseDot/PulseDot.js';

export type AgentPresence = 'available' | 'busy' | 'offline';

export interface AgentStatusProps {
  /** Whether the agent can take work. */
  status: AgentPresence;
  /** The agent's name, for example "Scheduling agent". */
  name?: string;
  /** What it is doing, shown while `busy` ("Reviewing 12 conversations"). */
  task?: ReactNode;
  /** Override the visible state word. Defaults to Available, Working or Offline. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

const WORD: Record<AgentPresence, string> = {
  available: 'Available',
  busy: 'Working',
  offline: 'Offline',
};

/**
 * `lynn/ai/agent-status`
 *
 * Whether an agent is available, working or offline: a small presence
 * indicator with its name and current task. Lynn-designed, not yet validated
 * against product designs: `PulseDot` alone is a live light, not a presence
 * model.
 *
 * The state is always a visible word (Available, Working, Offline), so the dot
 * is never the only signal. It is a polite `role="status"` region.
 *
 * Usage: next to an agent's name in a header or a list. Pass `task` while it
 * is working.
 *
 * Don't: use it for people's presence, or show `busy` without a `task` when
 * you know what the agent is doing.
 */
export function AgentStatus(props: AgentStatusProps) {
  const { status, name, task, label, className, style } = props;
  const classes = ['lynn-ai-agentstatus', `lynn-ai-agentstatus-${status}`, className]
    .filter(Boolean)
    .join(' ');
  const dot =
    status === 'busy' ? (
      <PulseDot tone="blue" size={10} />
    ) : status === 'available' ? (
      <span className="lynn-ai-agentstatus-dot lynn-ai-agentstatus-dot-on" aria-hidden="true" />
    ) : (
      <span className="lynn-ai-agentstatus-dot" aria-hidden="true" />
    );
  return (
    <span className={classes} style={style} role="status">
      <span className="lynn-ai-agentstatus-mark">{dot}</span>
      <span className="lynn-ai-agentstatus-text">
        {name ? <strong className="lynn-ai-agentstatus-name">{name}</strong> : null}
        <span className="lynn-ai-agentstatus-state">
          {label ?? WORD[status]}
          {status === 'busy' && task ? <span className="lynn-ai-agentstatus-task">: {task}</span> : null}
        </span>
      </span>
    </span>
  );
}
