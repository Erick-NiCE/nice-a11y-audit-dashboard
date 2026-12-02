import type { CSSProperties, ReactNode } from 'react';
export interface FilterOption {
    value: string;
    label: string;
}
export interface FilterDef {
    /** Stable id, handed to `onFilterChange`. */
    id: string;
    /** Filter name, for example "Channel". Also the placeholder and accessible name. */
    label: string;
    options: FilterOption[];
    /** Selected option value, or `null` for none. */
    value: string | null;
}
export interface FilterBarProps {
    filters: FilterDef[];
    /** Called with the filter id and the chosen value, or `null` when its chip is removed. */
    onFilterChange: (id: string, value: string | null) => void;
    /** Search text. Pass `onSearchChange` too to show the search field. */
    search?: string;
    onSearchChange?: (value: string) => void;
    searchPlaceholder?: string;
    /** Called by "Clear all". Defaults to clearing every filter through `onFilterChange`. */
    onClear?: () => void;
    /** Result count, announced politely when it changes. */
    resultCount?: number;
    /** Extra controls at the end of the row (a `Button`, a view `Tabs`). */
    children?: ReactNode;
    /** Accessible name. Default "Filters". */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A row of filter controls with removable chips for what is applied, a clear
 * action and a live result count.
 *
 * Lynn-designed from the Agentic `FilterBar` and Lyra's filtering patterns,
 * not yet validated against product designs. It composes `Dropdown` and
 * `SearchInput`, so each control is keyboard-operable; applied filters appear
 * as chips with their own remove buttons, and the count sits in an `aria-live`
 * region.
 *
 * Usage: keep selected values in state, feed `filters` and `onFilterChange`,
 * and let the same state filter the data under the bar. Show `resultCount` so
 * readers learn what the filters did.
 *
 * Don't: don't hold more than five or six filters in the row (move the rest
 * into a panel), and don't mutate the data in `onFilterChange` without also
 * updating `value`s: the bar is controlled and will not reflect a choice you
 * did not store.
 */
export declare function FilterBar(props: FilterBarProps): import("react").JSX.Element;
