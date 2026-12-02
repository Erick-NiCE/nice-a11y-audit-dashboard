import type { CSSProperties } from 'react';
export interface AskScope {
    /** Value reported to `onScopeChange`. */
    id: string;
    /** Visible label, for example "All conversations". */
    label: string;
}
export interface AskBarProps {
    /** Controlled text. Omit with `defaultValue` for an uncontrolled bar. */
    value?: string;
    /** Initial text when uncontrolled. */
    defaultValue?: string;
    /** Called on every edit. */
    onChange?: (value: string) => void;
    /** Called with the text on Enter or the send button. Shift+Enter inserts a new line. */
    onSubmit: (value: string) => void;
    /** Called when the stop button is pressed while `streaming`. */
    onStop?: () => void;
    /** While true the send button becomes a stop button and submitting is blocked. */
    streaming?: boolean;
    /** Scope options. Omit to hide the selector. */
    scopes?: AskScope[];
    /** Selected scope id. */
    scope?: string;
    /** Called with the scope id when it changes. */
    onScopeChange?: (id: string) => void;
    /** Placeholder text. */
    placeholder?: string;
    /** Accessible label of the textarea. Defaults to "Ask". */
    label?: string;
    disabled?: boolean;
    /** Tallest the textarea grows before it scrolls, in px. */
    maxHeight?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/ask-bar`
 *
 * The Ask bar: an auto-growing textarea, an optional scope selector and a send
 * button that becomes stop while an answer streams. The ref reaches the
 * textarea.
 *
 * Usage: at the bottom of a conversation or on Home, paired with
 * `SuggestionChip`s. Enter sends, Shift+Enter adds a line, Escape while
 * streaming stops. Works controlled (`value` + `onChange`) or uncontrolled.
 *
 * Don't: enable send on empty text (it is disabled for you), or submit while
 * `streaming`: the bar blocks it and offers stop instead.
 */
export declare const AskBar: import("react").ForwardRefExoticComponent<AskBarProps & import("react").RefAttributes<HTMLTextAreaElement>>;
