import type { CSSProperties } from 'react';
export type FeedbackRating = 'up' | 'down';
export interface FeedbackBarProps {
    /** Called when copy is pressed. The bar shows "Copied" for 2s afterwards. */
    onCopy?: () => void;
    /** Called when retry is pressed. Omit to hide the control. */
    onRetry?: () => void;
    /** Called with the new rating when a thumb is pressed. Omit to hide the thumbs. */
    onRate?: (rating: FeedbackRating) => void;
    /** Current rating. The caller owns it. */
    rating?: FeedbackRating | null;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/feedback-bar`
 *
 * Copy, retry and thumbs controls under an answer. Every control is a real `button` with a name, and the thumbs
 * are toggle buttons (`aria-pressed`), so the state is not carried by color.
 *
 * Usage: render it after the answer has finished streaming, and keep
 * `rating` in your state so the pressed thumb survives a re-render.
 *
 * Don't: show it while text is still arriving, or use it for undo: reverting
 * what an agent did is `UndoBar`.
 */
export declare function FeedbackBar(props: FeedbackBarProps): import("react").JSX.Element;
