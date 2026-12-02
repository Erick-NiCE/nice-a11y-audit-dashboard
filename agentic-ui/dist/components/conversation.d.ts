import { type ReactElement, type ReactNode } from 'react';
import { BaseProps } from './internal';
/** One scope the Ask bar can target. */
export interface AskScope {
    /** Value reported to `onScopeChange`. */
    id: string;
    /** Visible label, for example "All conversations". */
    label: string;
}
/** Props for {@link AskBar}. */
export interface AskBarProps extends BaseProps {
    /** The current text. The caller owns state. */
    value: string;
    /** Called on every edit. */
    onChange: (value: string) => void;
    /** Called with the text on Enter or the send button. Shift+Enter inserts a new line. */
    onSubmit: (value: string) => void;
    /** Called when the stop button is pressed while `streaming`. */
    onStop?: () => void;
    /** While true the send button becomes a stop button and `onSubmit` is blocked. */
    streaming?: boolean;
    /** Scope options. Omit to hide the selector. */
    scopes?: AskScope[];
    /** Id of the selected scope. */
    scope?: string;
    /** Called with the scope id when it changes. */
    onScopeChange?: (id: string) => void;
    /** Placeholder text. Defaults to "Ask anything about your contact center". */
    placeholder?: string;
}
/**
 * The Ask bar: scope selector, auto-growing textarea and send or stop.
 *
 * Usage: bottom of a conversation or on Home; pair with `SuggestionChip`s. Pressing Enter sends, Shift+Enter adds a line.
 *
 * Don't: leave the textarea without a label (it has one), or enable send with empty text.
 */
export declare function AskBar({ value, onChange, onSubmit, onStop, streaming, scopes, scope, onScopeChange, placeholder, className, style }: AskBarProps): ReactElement;
/** Props for {@link Message}. */
export interface MessageProps extends BaseProps {
    /** `user` renders a right-aligned pill bubble; `assistant` renders the AI response with its label. */
    role: 'user' | 'assistant';
    /** The message content. For assistant messages, usually `ReasoningSection`, `StreamingText`, `SourceChips` and `FeedbackBar`. */
    children: ReactNode;
}
/**
 * One turn in a conversation.
 *
 * Usage: user turns are plain text; assistant turns are labeled as AI automatically.
 *
 * Don't: render an assistant turn without its label, or put a user turn in the assistant style.
 */
export declare function Message({ role, children, className, style }: MessageProps): ReactElement;
/** Props for {@link ReasoningSection}. */
export interface ReasoningSectionProps extends BaseProps {
    /** Heading. Defaults to "Reasoning" (shimmering "Thinking" is shown while `streaming`). */
    title?: string;
    /** True while the agent is still reasoning: the title shimmers, the region is `aria-live="polite"` and starts open. */
    streaming?: boolean;
    /** Start open. Seeded once; remount to change. Ignored while streaming (always open). */
    defaultOpen?: boolean;
    /** The reasoning steps or text. */
    children: ReactNode;
}
/**
 * A collapsible "how I got this" section above an answer.
 *
 * Usage: show while the model reasons, collapse by default once the answer is final.
 *
 * Don't: present reasoning as verified fact, or hide it with no way to expand.
 */
export declare function ReasoningSection({ title, streaming, defaultOpen, children, className, style }: ReasoningSectionProps): ReactElement;
/** Props for {@link StreamingText}. */
export interface StreamingTextProps extends BaseProps {
    /** The markdown text so far. Supports **bold**, *italic*, `code`, `- ` lists and blank-line paragraphs. Unmatched markers are shown literally; matched ones are never left as raw asterisks. */
    text: string;
    /** True while tokens are still arriving: shows a caret and makes the region `aria-live="polite"` and `aria-busy`. */
    streaming?: boolean;
}
/**
 * Streamed markdown text with a caret while tokens arrive.
 *
 * Usage: feed it the growing string; it re-renders as a live region so assistive tech reads new text politely.
 *
 * Don't: pass HTML (it is never injected as HTML) or rely on it for tables or images: only the inline set above and lists render.
 */
export declare function StreamingText({ text, streaming, className, style }: StreamingTextProps): ReactElement;
/** Props for {@link CitationChip}. */
export interface CitationChipProps extends BaseProps {
    /** How many items (for example conversations or plays) the claim is based on. */
    count: number;
    /** Noun for the count, for example "conversations". Used in the accessible name. */
    noun?: string;
    /** Called when the chip is activated, to open the evidence. */
    onClick?: () => void;
}
/**
 * An inline chip with a play icon and a count, marking the evidence behind a sentence.
 *
 * Usage: right after the claim it supports; it opens the underlying items.
 *
 * Don't: use it for decoration or leave `onClick` unset when evidence exists.
 */
export declare function CitationChip({ count, noun, onClick, className, style }: CitationChipProps): ReactElement;
/** A dataset or source in {@link SourceChips}. */
export interface SourceItem {
    /** Stable id. */
    id: string;
    /** Visible name, for example "Conversations". */
    label: string;
}
/** Props for {@link SourceChips}. */
export interface SourceChipsProps extends BaseProps {
    /** Datasets the answer is based on. */
    sources: SourceItem[];
    /** The time range chip text, for example "Last 30 days". */
    timeRange?: string;
    /** Called when "See more details" is activated. Omit to hide it. */
    onSeeMore?: () => void;
    /** Lead-in text. Defaults to "Based on". */
    label?: string;
}
/**
 * The provenance row under an answer: "Based on", dataset chips, a time range and "See more details".
 *
 * Usage: under every assistant answer that makes a claim.
 *
 * Don't: leave it out when the answer cites data, or fill it with sources the answer did not use.
 */
export declare function SourceChips({ sources, timeRange, onSeeMore, label, className, style }: SourceChipsProps): ReactElement;
/** Props for {@link FeedbackBar}. */
export interface FeedbackBarProps extends BaseProps {
    /** Called when copy is pressed. */
    onCopy?: () => void;
    /** Called when retry is pressed. */
    onRetry?: () => void;
    /** Called with the new rating when thumbs are pressed. */
    onRate?: (rating: 'up' | 'down') => void;
    /** The current rating, if any. The caller owns state. */
    rating?: 'up' | 'down' | null;
}
/**
 * Copy, retry and thumbs controls under an answer.
 *
 * Usage: show after the answer finishes streaming.
 *
 * Don't: show while streaming, or use it for undo (undo is a labeled gap).
 */
export declare function FeedbackBar({ onCopy, onRetry, onRate, rating, className, style }: FeedbackBarProps): ReactElement;
/** Props for {@link FollowUpChips}. */
export interface FollowUpChipsProps extends BaseProps {
    /** The suggested follow-up questions. */
    suggestions: string[];
    /** Called with the chosen suggestion text. */
    onSelect: (text: string) => void;
}
/**
 * Follow-up questions offered after an answer.
 *
 * Usage: two or three, phrased as the user would ask them.
 *
 * Don't: offer more than four, or use for actions that change data.
 */
export declare function FollowUpChips({ suggestions, onSelect, className, style }: FollowUpChipsProps): ReactElement;
