import type { CSSProperties, ReactNode } from 'react';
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
export declare function AgentStatus(props: AgentStatusProps): import("react").JSX.Element;
