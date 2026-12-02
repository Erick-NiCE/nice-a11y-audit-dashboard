import type { CSSProperties, ReactNode } from 'react';
export type AgentErrorKind = 'failed' | 'refused' | 'blocked' | 'timeout';
export interface AgentErrorProps {
    /** `failed`: something broke. `refused`: the agent will not do it. `blocked`: it lacks access. `timeout`: it took too long. */
    kind?: AgentErrorKind;
    /** What happened, as a plain sentence. Overrides the default for `kind`. */
    title?: string;
    /** What it means for the person and what to do next. */
    children?: ReactNode;
    /** Technical detail (a message, a request id). Collapsed behind "Details". */
    details?: string;
    /** Label of the retry action. Omit to hide it. Not shown for `refused`. */
    retryLabel?: string;
    /** Called when retry is pressed. */
    onRetry?: () => void;
    /** Label of a second action, for example "Contact support". */
    secondaryLabel?: string;
    /** Called when the second action is pressed. */
    onSecondary?: () => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/agent-error`
 *
 * A failure or refusal in an AI surface: what happened, what it means, and
 * what to do. Lynn-designed, not yet validated against product designs:
 * `EmptyState` is for empty data, not failure.
 *
 * It is `role="alert"`, so it is announced as soon as it appears. The kind
 * is a word in the heading and an icon, never color alone, and technical
 * detail sits behind a real disclosure button.
 *
 * Usage: in place of the answer where the answer would have been. Say what
 * the person can do; offer retry for `failed` and `timeout`, and a route to a
 * human for `refused` and `blocked`.
 *
 * Don't: show a raw stack trace as the message (use `details`), blame the
 * person, or offer retry on a refusal: the same request will be refused again.
 */
export declare function AgentError(props: AgentErrorProps): import("react").JSX.Element;
