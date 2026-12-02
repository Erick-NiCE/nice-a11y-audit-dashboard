import type { CSSProperties, ReactNode } from 'react';
export type AttentionCategory = 'signal' | 'automate' | 'improve' | 'knowledge';
export interface AttentionItemProps {
    /** SIGNAL (something changed), AUTOMATE (a task to hand off), IMPROVE (a quality gain), KNOWLEDGE (a content gap). */
    category: AttentionCategory;
    /** The one-sentence finding. */
    children: ReactNode;
    /** Label of the action, for example "Investigate". */
    actionLabel: string;
    /** Called when the action is activated. */
    onAction?: () => void;
    /** Fade the row in with `Reveal`. Use it for items that arrive after first paint. */
    reveal?: boolean;
    /** Stagger position for `reveal`. */
    index?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/attention-item`
 *
 * One row of the attention feed: a category badge, one sentence and one
 * action. The category is a word in a `Badge`, so color is never the only
 * cue.
 *
 * Usage: inside `AttentionFeed`. Keep the sentence to a single finding. Set
 * `reveal` on rows that arrive after the page has loaded.
 *
 * Don't: add a second action to one row, or invent categories beyond the
 * four. The feed's filters count on exactly these.
 */
export declare function AttentionItem(props: AttentionItemProps): import("react").JSX.Element;
