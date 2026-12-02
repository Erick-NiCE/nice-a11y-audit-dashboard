import type { CSSProperties } from 'react';
export interface SkeletonProps {
    /** How many shimmering rows to render. */
    rows?: number;
    /** 32px rows instead of 52px, for dense lists. */
    compact?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * The loading placeholder: a column of shimmering rows, shown while a list's
 * real content is still being computed.
 *
 * It renders *immediately*, so a slow load reads as "working" rather than
 * "broken".
 *
 * Usage: render it in place of the list while the real rows are still coming,
 * and set `rows` to the count you expect so the layout does not jump when they
 * arrive. `compact` drops 52px rows to 32px for a dense list. Pair it with a
 * `Spinner` or `ProgressBar` only if the wait is long enough to need a second
 * signal.
 *
 * Don't: don't use it as an empty state - the whole block is `aria-hidden`, so
 * a screen reader hears nothing at all and a permanent skeleton is
 * indistinguishable from a hang. "Nothing here" needs real text, e.g.
 * `DataTable`'s `emptyText`. And don't pass a negative `rows` expecting to
 * hide it: the count is floored at 0, which renders an empty container rather
 * than nothing.
 */
export declare function Skeleton(props: SkeletonProps): import("react").JSX.Element;
