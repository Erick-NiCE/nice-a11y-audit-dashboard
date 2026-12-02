import type { CSSProperties } from 'react';
export interface PaginationProps {
    /** Current page, 1-based. */
    page: number;
    onPageChange: (page: number) => void;
    /** Total pages. Or pass `total` and `pageSize` and it is derived. */
    pageCount?: number;
    /** Total item count, for the "Showing a to b of n" summary and the page count. */
    total?: number;
    /** Items per page. Default 10. */
    pageSize?: number;
    /** Offer a page-size picker with these sizes. Needs `onPageSizeChange`. */
    pageSizeOptions?: number[];
    onPageSizeChange?: (size: number) => void;
    /** Page buttons shown each side of the current one. Default 1. */
    siblings?: number;
    /** Accessible name of the landmark. Default "Pagination". */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Page controls for a long list or table: previous and next, numbered pages
 * with ellipses, a "Showing a to b of n" summary and an optional page-size
 * picker.
 *
 * Covers Lyra's Pagination; Lynn-designed, not yet validated against product
 * designs. A `nav` landmark of real buttons: the current page has
 * `aria-current="page"` and a filled style, previous and next disable at the
 * ends, and the summary is a polite live region so a page change is announced.
 *
 * Usage: keep `page` in state, give `total` and `pageSize` (or `pageCount`),
 * and slice your data by the same numbers. Add `pageSizeOptions` for tables
 * people scan at different depths.
 *
 * Don't: don't use it for infinite or unknown-length lists (use a "Load more"
 * button), and don't leave `page` outside 1 to `pageCount`: it is clamped for
 * display but your data slice will not be.
 */
export declare function Pagination(props: PaginationProps): import("react").JSX.Element;
