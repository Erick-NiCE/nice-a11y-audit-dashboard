import type { CSSProperties, ReactNode } from 'react';
export interface ReasoningSectionProps {
    /** Heading once reasoning is done. Defaults to "Reasoning". */
    title?: string;
    /** Heading while `streaming`. Defaults to "Thinking". */
    streamingTitle?: string;
    /** True while the agent is still reasoning: the title shimmers and the body is a polite live region. */
    streaming?: boolean;
    /** Start open once streaming has ended. Seeded once; remount to change. */
    defaultOpen?: boolean;
    /** Controlled open state. When set, `onOpenChange` must update it. */
    open?: boolean;
    /** Called with the next open state when the person toggles. */
    onOpenChange?: (open: boolean) => void;
    /** The reasoning text or steps. */
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/reasoning-section`
 *
 * A collapsible "how I got this" section above an answer, with a shimmering
 * heading while the model is still reasoning. It is a real disclosure: a `button` with
 * `aria-expanded` and `aria-controls`.
 *
 * Usage: while `streaming` it opens by itself; once the answer is final it
 * collapses again unless the person opened or closed it, in which case their
 * choice sticks. The toggle is never disabled, so keyboard users can always
 * collapse a long stream.
 *
 * Don't: present reasoning as verified fact, or render it with no way to
 * expand it.
 */
export declare function ReasoningSection(props: ReasoningSectionProps): import("react").JSX.Element;
