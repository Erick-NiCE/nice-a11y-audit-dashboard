import type { CSSProperties, ReactNode } from 'react';
export type DataTableAlign = 'left' | 'center' | 'right';
export type SortDirection = 'asc' | 'desc';
export interface DataTableColumn {
    /** Key read out of each row, and the sort key. */
    key: string;
    label: ReactNode;
    /** Adds the sort affordance to this header. */
    sortable?: boolean;
    align?: DataTableAlign;
    /** Fixed width (any CSS length) for this column. */
    width?: string;
    /** Lets the column be hidden from its menu and the Columns picker. Default true. */
    hideable?: boolean;
    /** Start hidden (when `columnMenu` is on). Seeded once. */
    defaultHidden?: boolean;
}
export type DataTableDensity = 'compact' | 'comfortable' | 'spacious';
/** One row. Values may be anything `renderCell` knows how to draw. */
export type DataTableRow = Record<string, unknown>;
export interface DataTableSort {
    key: string;
    direction: SortDirection;
}
export interface DataTableProps {
    columns: DataTableColumn[];
    rows: DataTableRow[];
    /**
     * Draws one cell. Return `undefined` to fall back to the default rendering
     * (the raw value, or an em dash when it is null). This is where a `Badge`
     * pill or an inline `ProgressBar` goes.
     */
    renderCell?: (row: DataTableRow, column: DataTableColumn) => ReactNode;
    /** Sort to apply on mount. */
    defaultSort?: DataTableSort;
    /**
     * Stable key per row. Defaults to the row's index, which is fine while the
     * table owns its own ordering but not if the caller also reorders `rows`.
     */
    rowKey?: (row: DataTableRow, index: number) => string;
    /** Accessible name for the table. */
    ariaLabel?: string;
    /** Shown in place of the body when `rows` is empty. */
    emptyText?: ReactNode;
    /** Controlled sort. Pass with `onSortChange`; `null` means unsorted. */
    sort?: DataTableSort | null;
    onSortChange?: (sort: DataTableSort | null) => void;
    /** Row spacing: `compact` (dense), `comfortable` (default) or `spacious`. */
    density?: DataTableDensity;
    /** Pin the header while the body scrolls. Needs `maxHeight`. */
    stickyHeader?: boolean;
    /** Height cap (any CSS length) after which the body scrolls. Pairs with `stickyHeader`. */
    maxHeight?: string | number;
    /** Adds a checkbox column. Selection is keyed by `rowKey`. */
    selectable?: boolean;
    /** Controlled selection (row keys). */
    selectedKeys?: string[];
    /** Initial selection when uncontrolled. */
    defaultSelectedKeys?: string[];
    onSelectionChange?: (keys: string[]) => void;
    /** Accessible name for one row's checkbox. Default "Select row N". */
    rowLabel?: (row: DataTableRow, index: number) => string;
    /** Adds a per-column menu (sort, hide) and a toolbar Columns picker. */
    columnMenu?: boolean;
    /** Title shown at the start of the toolbar. */
    title?: ReactNode;
    /** Toolbar content at the end (search, `Button`s). Setting any toolbar prop shows the toolbar. */
    toolbar?: ReactNode;
    /** Shown in the toolbar in place of the title while rows are selected. */
    bulkActions?: ReactNode;
    /** Skeleton rows in place of the body. */
    loading?: boolean;
    /** How many skeleton rows to draw while `loading`. Default 5. */
    loadingRows?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * A sortable table. The header cycles through three states (unsorted ->
 * ascending -> descending -> unsorted), so a column can always return to the
 * original order; the `⇅` glyph marks an unsorted column.
 *
 * Usage: mark `sortable` only on the columns that are actually worth sorting,
 * since each one turns its header into a button. `renderCell` is the hook for
 * a `Badge` pill or an inline `ProgressBar`, and returning `undefined` from it
 * falls through to the default rendering for that one cell. Pass `ariaLabel`
 * (the `<table>` has no caption) and `emptyText` for the zero-row case; pass
 * `rowKey` as soon as the caller reorders or filters `rows`, because the
 * default key is the index.
 *
 * Additions (covers Lyra's Grid; Lynn-designed, not yet validated against
 * product designs): `density`, `stickyHeader` with
 * `maxHeight`, row `selectable` with a select-all checkbox that goes
 * indeterminate, a `columnMenu` (per-column sort and hide, plus a Columns
 * picker), a `toolbar` row with a live "N selected" state and `bulkActions`,
 * `loading` skeleton rows, and an optional controlled `sort`. Sort and
 * selection changes are announced in a polite live region.
 *
 * Usage (additions): turn on `selectable` only when there is a bulk action to
 * take, pair `stickyHeader` with a `maxHeight`, and give `rowKey` a stable id
 * whenever `selectable` is on, since selection is stored by key.
 *
 * Don't: don't treat `defaultSort` as a controlled prop - it seeds the sort
 * state once on mount, so changing it later does nothing without remounting
 * the table. And don't return `null` from `renderCell` meaning "use the
 * default": only `undefined` falls through, `null` renders a genuinely empty
 * cell.
 */
export declare function DataTable(props: DataTableProps): import("react").JSX.Element;
