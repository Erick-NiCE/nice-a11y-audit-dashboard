import type { CSSProperties, ReactNode } from 'react';
export interface UndoBarProps {
    /** What the agent did ("Moved 12 conversations to Archive"). */
    message: ReactNode;
    /** Called when Undo is pressed. */
    onUndo: () => void;
    /** Called when the bar is dismissed, or when the window runs out (see `onExpire`). */
    onDismiss?: () => void;
    /** Called when `duration` runs out with no undo. The change then stands. */
    onExpire?: () => void;
    /** How long the undo window stays open, in ms. 0 keeps it open until dismissed. Defaults to 10000. */
    duration?: number;
    /** Label of the undo button. Defaults to "Undo". */
    undoLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/undo-bar`
 *
 * Reverts something an agent just did: a message, an Undo button and a
 * shrinking window. Lynn-designed, not yet validated against product designs:
 * Agentic's `FeedbackBar` has no undo.
 *
 * The window pauses while the pointer or keyboard focus is inside, so nobody
 * loses the chance to undo mid-reach, and `duration={0}` makes it permanent
 * until dismissed. It is a polite `role="status"` region, so the message is
 * announced when it appears. The time left is shown as a bar, and with reduced
 * motion the bar is held still.
 *
 * Usage: render it right after the agent acts on something reversible, and
 * wire `onUndo` to a real revert. Unmount it from `onDismiss` and `onExpire`.
 *
 * Don't: use it as a stand-in for `ApprovalGate` on a hard-to-reverse action,
 * or let `duration` get so short that a keyboard user cannot reach Undo.
 */
export declare function UndoBar(props: UndoBarProps): import("react").JSX.Element;
