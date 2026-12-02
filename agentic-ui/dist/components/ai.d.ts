import { type ReactElement, type ReactNode } from 'react';
import { BaseProps } from './internal';
/** Props for {@link AiLabel}. */
export interface AiLabelProps extends BaseProps {
    /** The label text. Defaults to "AI". Anything AI-generated is labeled. */
    children?: ReactNode;
}
/**
 * The sparkle plus purple-tinted caps label that marks AI-generated content.
 *
 * Usage: on every AI-generated card, message and recommendation, before the content.
 *
 * Don't: use it on content a person wrote, and do not drop it to save space.
 */
export declare function AiLabel({ children, className, style }: AiLabelProps): ReactElement;
/** Props for {@link RecommendedActionCard}. */
export interface RecommendedActionCardProps extends BaseProps {
    /** The recommendation, as an action ("Automate password-reset calls"). */
    title: string;
    /** Why, in one or two sentences. */
    body?: string;
    /** The value of acting, for example "Save 4.2 hrs/week". Shown as a chip. */
    value?: string;
    /** Label of the primary action button. */
    actionLabel: string;
    /** Called when the primary action is activated. */
    onAction?: () => void;
}
/**
 * A recommendation with its value chip and one primary action.
 *
 * Usage: inside `AiBriefingCard` or on its own on an Opportunities page; one clear action only.
 *
 * Don't: let it perform the action without a person choosing it: an approval gate is a labeled gap, so the button only reports `onAction`.
 */
export declare function RecommendedActionCard({ title, body, value, actionLabel, onAction, className, style }: RecommendedActionCardProps): ReactElement;
/** A stat shown in an {@link AiBriefingCard}. */
export interface BriefingStat {
    /** What is measured. */
    label: string;
    /** The value, formatted. */
    value: string;
    /** Tint of the chip. */
    tone?: 'neutral' | 'critical' | 'success';
}
/** Props for {@link AiBriefingCard}. */
export interface AiBriefingCardProps extends BaseProps {
    /** Label text next to the sparkle. Defaults to "AI briefing". */
    label?: string;
    /** The narrative paragraph. Pass a `StreamingText` while it generates. */
    narrative: ReactNode;
    /** Stat chips under the narrative. */
    stats?: BriefingStat[];
    /** Recommended actions rendered under "Recommended actions". */
    actions?: RecommendedActionCardProps[];
    /** Called when refresh is activated. Omit to hide the refresh button. */
    onRefresh?: () => void;
    /** Start collapsed. Seeded once; remount to change. */
    defaultCollapsed?: boolean;
    /** True while the briefing is being regenerated: the label shimmers and the region is `aria-busy`. */
    refreshing?: boolean;
    /** Sources the briefing is based on, shown as a caption. Anything that makes a claim should show its sources. */
    sourcesNote?: string;
}
/**
 * The AI briefing: label, narrative, stat chips and recommended actions on the AI gradient.
 *
 * Usage: top of Home, Opportunities and Analyze; it is the one place the AI gradient surface is used on a page.
 *
 * Don't: use the gradient on generic cards, or show the briefing without a way to see where it came from (`sourcesNote`).
 */
export declare function AiBriefingCard({ label, narrative, stats, actions, onRefresh, defaultCollapsed, refreshing, sourcesNote, className, style }: AiBriefingCardProps): ReactElement;
/** Category of an {@link AttentionItem}. */
export type AttentionCategory = 'signal' | 'automate' | 'improve' | 'knowledge';
/** Props for {@link AttentionItem}. */
export interface AttentionItemProps extends BaseProps {
    /** SIGNAL (something changed), AUTOMATE (a task to hand off), IMPROVE (a quality gain), KNOWLEDGE (a content gap). */
    category: AttentionCategory;
    /** The one-sentence finding. */
    children: ReactNode;
    /** Label of the action, for example "Investigate". */
    actionLabel: string;
    /** Called when the action is activated. */
    onAction?: () => void;
}
/**
 * One row of the attention feed: category tag, a sentence and an action.
 *
 * Usage: inside `AttentionFeed`; keep the sentence to one line of meaning.
 *
 * Don't: add more than one action per item or invent categories beyond the four.
 */
export declare function AttentionItem({ category, children, actionLabel, onAction, className, style }: AttentionItemProps): ReactElement;
/** A filter chip of an {@link AttentionFeed}. */
export interface AttentionFilter {
    /** Stable id; `all` is conventional for the unfiltered chip. */
    id: string;
    /** Chip label. */
    label: string;
    /** Count of items under this filter. */
    count: number;
}
/** Props for {@link AttentionFeed}. */
export interface AttentionFeedProps extends BaseProps {
    /** Heading of the feed, for example "Needs your attention". */
    title: string;
    /** Filter chips with counts. */
    filters: AttentionFilter[];
    /** Id of the active filter. The caller owns state and passes only matching items as children. */
    activeFilter: string;
    /** Called with the filter id when a chip is chosen. */
    onFilterChange: (id: string) => void;
    /** The `AttentionItem` rows. */
    children: ReactNode;
}
/**
 * The attention feed: a heading, count filter chips and a list of `AttentionItem`s.
 *
 * Usage: the caller filters the children by `activeFilter`; wrap newly added items in `Reveal`.
 *
 * Don't: put anything but `AttentionItem` in the list.
 */
export declare function AttentionFeed({ title, filters, activeFilter, onFilterChange, children, className, style }: AttentionFeedProps): ReactElement;
/** Props for {@link KpiTile}. */
export interface KpiTileProps extends BaseProps {
    /** What the KPI is, for example "Average handle time". */
    label: string;
    /** The big value, formatted. */
    value: string;
    /** Change versus the comparison period, for example "-8.2%". */
    delta?: string;
    /** Whether the delta is good, bad or neutral. This sets text color and a word for assistive tech; it does not decide the sign. */
    deltaTone?: 'good' | 'bad' | 'neutral';
    /** What the number covers, for example "All voice queues". */
    scope?: string;
    /** The period, for example "Last 7 days". */
    period?: string;
    /** Subtle status background: `critical` (red tint), `success` (green tint) or `neutral` (white). */
    status?: 'neutral' | 'critical' | 'success';
    /** Called when edit is activated. Omit to hide the control. */
    onEdit?: () => void;
    /** Called when remove is activated. Omit to hide the control. */
    onRemove?: () => void;
}
/**
 * A KPI tile with value, delta, scope, period and an optional status tint.
 *
 * Usage: Home dashboards; the tint is a secondary cue, the delta text and `StatusTag`-style words carry the meaning.
 *
 * Don't: use the tint alone to say good or bad, or show a value without its scope and period.
 */
export declare function KpiTile({ label, value, delta, deltaTone, scope, period, status, onEdit, onRemove, className, style }: KpiTileProps): ReactElement;
/** Props for {@link SuggestionChip}. */
export interface SuggestionChipProps extends BaseProps {
    /** The suggested question or action text. */
    children: ReactNode;
    /** Called when the chip is chosen. */
    onClick?: () => void;
}
/**
 * A pill suggesting a question to ask, with a sparkle dot.
 *
 * Usage: under the Ask bar and as follow-ups; the text is exactly what will be asked.
 *
 * Don't: use it as a navigation link or a filter (use the chips of `AttentionFeed` or `FilterBar`).
 */
export declare function SuggestionChip({ children, onClick, className, style }: SuggestionChipProps): ReactElement;
