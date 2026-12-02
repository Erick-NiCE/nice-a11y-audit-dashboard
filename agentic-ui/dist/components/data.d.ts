import { type ReactElement, type ReactNode } from 'react';
import { BaseProps, type IconName } from './internal';
/** Props for {@link CountBadge}. */
export interface CountBadgeProps extends BaseProps {
    /** The number to show. */
    count: number;
    /** Counts above this show as `max+`. Defaults to 99. */
    max?: number;
    /** `critical` for unread alerts (bell), `neutral` for filter-chip counts, `ai` for AI-generated item counts. */
    tone?: 'critical' | 'neutral' | 'ai';
    /** Screen-reader text, for example "unread notifications". The number is read first. */
    label?: string;
}
/**
 * A small numeric pill.
 *
 * Usage: next to a bell, a filter chip or a tab; hide it when the count is 0 unless zero is meaningful.
 *
 * Don't: put sentences in it or use it as a status (use `StatusTag`).
 */
export declare function CountBadge({ count, max, tone, label, className, style }: CountBadgeProps): ReactElement;
/** The meaning a {@link StatusTag} carries. */
export type StatusKind = 'critical' | 'success' | 'warning' | 'info' | 'neutral' | 'ai';
/** Props for {@link StatusTag}. */
export interface StatusTagProps extends BaseProps {
    /** The status meaning; sets the Lyra status tint and strong text color. */
    status: StatusKind;
    /** The status text. Always a word ("At risk"), because color alone is not a signal. */
    children: ReactNode;
}
/**
 * A tinted status tag.
 *
 * Usage: one or two words describing state ("On track", "At risk", "Needs review").
 *
 * Don't: rely on color alone, or use `ai` for anything the AI did not generate.
 */
export declare function StatusTag({ status, children, className, style }: StatusTagProps): ReactElement;
/** One option of a {@link SegmentedToggle}. */
export interface SegmentedOption {
    /** Value reported to `onChange`. */
    value: string;
    /** Visible label. */
    label: string;
}
/** Props for {@link SegmentedToggle}. */
export interface SegmentedToggleProps extends BaseProps {
    /** The options, two to four. */
    options: SegmentedOption[];
    /** The selected value. The caller owns state. */
    value: string;
    /** Called with the new value when a segment is chosen. */
    onChange: (value: string) => void;
    /** Accessible name for the group, for example "View". Required. */
    ariaLabel: string;
}
/**
 * A segmented single-choice toggle (Topics / Categories, Briefing / Full view).
 *
 * Usage: switches how the same data is shown; arrow keys move the selection.
 *
 * Don't: use it for navigation between pages (use `PageTabs`) or for more than four options.
 */
export declare function SegmentedToggle({ options, value, onChange, ariaLabel, className, style }: SegmentedToggleProps): ReactElement;
/** One tab of {@link PageTabs}. */
export interface PageTab {
    /** Stable id. */
    id: string;
    /** Visible label. */
    label: string;
    /** Optional count shown in a `CountBadge`. */
    count?: number;
}
/** Props for {@link PageTabs}. */
export interface PageTabsProps extends BaseProps {
    /** The tabs, in order. */
    tabs: PageTab[];
    /** Id of the active tab. The caller owns state and renders the panel. */
    value: string;
    /** Called with the tab id when a tab is chosen. */
    onChange: (id: string) => void;
    /** Accessible name for the tab list, for example "Analyze sections". */
    ariaLabel: string;
}
/**
 * Underlined page-level tabs (Overview, Goals, Scorecard).
 *
 * Usage: switch between peer views of one page; render the active panel yourself and give it `role="tabpanel"`.
 *
 * Don't: use for persona switching (use `PersonaTabs`) or for a two-way view toggle (use `SegmentedToggle`).
 */
export declare function PageTabs({ tabs, value, onChange, ariaLabel, className, style }: PageTabsProps): ReactElement;
/** Props for {@link EmptyState}. */
export interface EmptyStateProps extends BaseProps {
    /** Glyph shown above the title. */
    icon?: IconName;
    /** What is empty, in a few words. */
    title: string;
    /** One sentence on why and what to do. */
    description?: string;
    /** Optional primary action, usually a `button`. */
    action?: ReactNode;
}
/**
 * A dashed empty-state container.
 *
 * Usage: when a list or view has nothing yet; always offer the next step in `action`.
 *
 * Don't: use it for errors or "the agent could not" states: those are labeled gaps with no design yet.
 */
export declare function EmptyState({ icon, title, description, action, className, style }: EmptyStateProps): ReactElement;
/** One active or available filter in a {@link FilterBar}. */
export interface FilterItem {
    /** Stable id, for example `channel`. */
    id: string;
    /** Filter name, for example "Channel". */
    label: string;
    /** Current value text, for example "Voice". Omit when the filter has no value set. */
    value?: string;
}
/** Props for {@link FilterBar}. */
export interface FilterBarProps extends BaseProps {
    /** The filters shown as chips (date range, channel, project, flow). */
    filters: FilterItem[];
    /** Called with the filter id when its chip is activated, so the caller can open its menu. */
    onFilterClick?: (id: string) => void;
    /** Called when "Add filter" is activated. Omit to hide the button. */
    onAddFilter?: () => void;
    /** Label for the add button. */
    addLabel?: string;
}
/**
 * A row of filter chips plus an "Add filter" button.
 *
 * Usage: the caller owns each filter's menu; the bar only reports clicks.
 *
 * Don't: use it to filter an `AttentionFeed` by category (that has its own count chips).
 */
export declare function FilterBar({ filters, onFilterClick, onAddFilter, addLabel, className, style }: FilterBarProps): ReactElement;
