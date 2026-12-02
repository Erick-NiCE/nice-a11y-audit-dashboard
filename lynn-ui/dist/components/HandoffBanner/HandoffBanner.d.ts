import type { CSSProperties, ReactNode } from 'react';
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
export declare function HandoffBanner(props: HandoffBannerProps): import("react").JSX.Element;
