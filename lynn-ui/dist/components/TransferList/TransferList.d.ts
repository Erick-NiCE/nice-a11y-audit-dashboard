import type { CSSProperties } from 'react';
export interface TransferItem {
    /** Unique id; this is what `value` holds. */
    id: string;
    label: string;
    disabled?: boolean;
}
export interface TransferListProps {
    /** Every item that can be on either side. */
    items: TransferItem[];
    /** Ids on the right-hand (chosen) side, in order. Controlled when provided. */
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
    /** Heading of the left list. */
    sourceTitle?: string;
    /** Heading of the right list. */
    targetTitle?: string;
    /** Add a filter box above each list. */
    searchable?: boolean;
    /** Height of each list, in px. */
    listHeight?: number;
    disabled?: boolean;
    /** Accessible name of the whole control. */
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A dual list: pick items on the left, move them to the right, and back.
 *
 * Every row is a real checkbox, so keyboard and screen reader behavior is
 * native: Tab into a list, Space toggles a row. The four buttons between the
 * lists move the checked rows (`>`, `<`) or every available row (`>>`, `<<`)
 * and are disabled when there is nothing to move. Double click also moves one
 * row. A polite status line announces each move. Each list has a "select all"
 * checkbox (indeterminate when partial) that respects the filter.
 *
 * Usage: `items` is the full set; `value` is the ids on the right, in the
 * order they were moved, controlled or uncontrolled. `searchable` adds a
 * filter per list. Use it for permission or column assignment where order
 * matters little and both sides must stay visible; use a multi-select for a
 * short list and `CheckboxGroup` for a handful of options.
 *
 * Don't: don't pass ids in `value` that are not in `items`, they are ignored
 * but kept out of the result. Don't give it more than a few hundred items, rows
 * are not virtualized. Lynn-designed, not yet validated against
 * product designs.
 */
export declare function TransferList(props: TransferListProps): import("react").JSX.Element;
