import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { IconArrowsSort, IconChevronDown, IconChevronUp } from '../../icons/icons.js';
import { ShellIcon } from '../AppShell/shellIcons.js';
import { FloatingMenu } from './FloatingMenu.js';
import type { MenuItem } from './FloatingMenu.js';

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
 * Comparator: null and undefined sink to the
 * bottom whichever way the column is pointing, strings compare with
 * `localeCompare`, everything else numerically.
 */
function compare(a: unknown, b: unknown, direction: SortDirection): number {
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;
  const sign = direction === 'asc' ? 1 : -1;
  if (typeof a === 'string' && typeof b === 'string') {
    return sign * a.localeCompare(b);
  }
  return sign * (Number(a) - Number(b));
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
export function DataTable(props: DataTableProps) {
  const {
    columns,
    rows,
    renderCell,
    defaultSort,
    rowKey,
    ariaLabel,
    emptyText = 'Nothing to show',
    sort: sortProp,
    onSortChange,
    density = 'comfortable',
    stickyHeader = false,
    maxHeight,
    selectable = false,
    selectedKeys: selectedProp,
    defaultSelectedKeys,
    onSelectionChange,
    rowLabel,
    columnMenu = false,
    title,
    toolbar,
    bulkActions,
    loading = false,
    loadingRows = 5,
    className,
    style,
  } = props;

  const [sortState, setSortState] = useState<DataTableSort | null>(defaultSort ?? null);
  const sort = sortProp !== undefined ? sortProp : sortState;
  const applySort = useCallback(
    (next: DataTableSort | null) => {
      if (sortProp === undefined) setSortState(next);
      onSortChange?.(next);
    },
    [sortProp, onSortChange]
  );

  const [hidden, setHidden] = useState<Set<string>>(
    () => new Set(columns.filter((c) => c.defaultHidden).map((c) => c.key))
  );
  const visible = columnMenu ? columns.filter((c) => !hidden.has(c.key)) : columns;

  const keyed = useMemo(
    () => rows.map((row, index) => ({ row, index, key: rowKey ? rowKey(row, index) : String(index) })),
    [rows, rowKey]
  );

  const sorted = useMemo(() => {
    if (sort == null) return keyed;
    // Array.prototype.sort is stable, so rows that tie keep their input
    // order.
    return [...keyed].sort((a, b) =>
      compare(a.row[sort.key], b.row[sort.key], sort.direction)
    );
  }, [keyed, sort]);

  // Selection: controlled when `selectedKeys` is given.
  const [selState, setSelState] = useState<string[]>(defaultSelectedKeys ?? []);
  const selected = selectedProp ?? selState;
  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const setSelected = (keys: string[]) => {
    if (selectedProp === undefined) setSelState(keys);
    onSelectionChange?.(keys);
  };
  const allKeys = keyed.map((k) => k.key);
  const selectedCount = allKeys.filter((k) => selectedSet.has(k)).length;
  const allChecked = allKeys.length > 0 && selectedCount === allKeys.length;
  const someChecked = selectedCount > 0 && !allChecked;
  const headCheck = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (headCheck.current) headCheck.current.indeterminate = someChecked;
  }, [someChecked]);

  const toggleRow = (key: string) =>
    setSelected(selectedSet.has(key) ? selected.filter((k) => k !== key) : [...selected, key]);
  const toggleAll = () => setSelected(allChecked ? [] : allKeys);

  const cycle = (key: string) => {
    if (sort == null || sort.key !== key) applySort({ key, direction: 'asc' });
    else if (sort.direction === 'asc') applySort({ key, direction: 'desc' });
    else applySort(null);
  };

  // Column menu state.
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const menuAnchors = useRef<Record<string, HTMLButtonElement | null>>({});
  const columnsBtn = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setMenuFor(null), []);

  const hideColumn = (key: string) =>
    setHidden((h) => {
      const next = new Set(h);
      next.add(key);
      return next;
    });
  const toggleColumn = (key: string) =>
    setHidden((h) => {
      const next = new Set(h);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const menuItemsFor = (column: DataTableColumn): MenuItem[] => {
    const items: MenuItem[] = [];
    if (column.sortable) {
      items.push(
        { key: 'asc', label: 'Sort ascending', onSelect: () => applySort({ key: column.key, direction: 'asc' }), icon: <ShellIcon.ArrowUp size={14} /> },
        { key: 'desc', label: 'Sort descending', onSelect: () => applySort({ key: column.key, direction: 'desc' }), icon: <ShellIcon.ArrowDown size={14} /> }
      );
      if (sort?.key === column.key)
        items.push({ key: 'clear', label: 'Clear sort', onSelect: () => applySort(null), icon: <ShellIcon.Close size={14} /> });
    }
    if (column.hideable !== false && visible.length > 1)
      items.push({ key: 'hide', label: 'Hide column', onSelect: () => hideColumn(column.key) });
    return items;
  };

  const showToolbar = title != null || toolbar != null || bulkActions != null || columnMenu || (selectable && selectedCount > 0);
  const colSpan = visible.length + (selectable ? 1 : 0);
  const announce =
    (sort ? `Sorted by ${labelText(columns.find((c) => c.key === sort.key)?.label, sort.key)}, ${sort.direction === 'asc' ? 'ascending' : 'descending'}. ` : '') +
    (selectable ? `${selectedCount} of ${allKeys.length} selected.` : '');

  const classes = [
    'lynn-data-table',
    `lynn-data-table-density-${density}`,
    stickyHeader ? 'lynn-data-table-sticky' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      {showToolbar ? (
        <div className="lynn-data-table-toolbar">
          {selectable && selectedCount > 0 ? (
            <div className="lynn-data-table-selection">
              <span className="lynn-data-table-selcount">{selectedCount} selected</span>
              {bulkActions}
              <button type="button" className="lynn-data-table-link" onClick={() => setSelected([])}>
                Clear
              </button>
            </div>
          ) : title != null ? (
            <div className="lynn-data-table-title">{title}</div>
          ) : (
            <div />
          )}
          <div className="lynn-data-table-toolbar-end">
            {toolbar}
            {columnMenu ? (
              <>
                <button
                  type="button"
                  ref={columnsBtn}
                  className="lynn-data-table-tool"
                  aria-haspopup="menu"
                  aria-expanded={menuFor === '__columns'}
                  onClick={() => setMenuFor(menuFor === '__columns' ? null : '__columns')}
                >
                  <ShellIcon.Columns />
                  Columns
                </button>
                {menuFor === '__columns' ? (
                  <FloatingMenu
                    anchorRef={columnsBtn as React.RefObject<HTMLElement>}
                    label="Columns"
                    align="end"
                    onClose={closeMenu}
                    items={columns.map((c) => ({
                      key: c.key,
                      label: labelText(c.label, c.key),
                      checked: !hidden.has(c.key),
                      keepOpen: true,
                      disabled: c.hideable === false || (!hidden.has(c.key) && visible.length <= 1),
                      onSelect: () => toggleColumn(c.key),
                    }))}
                  />
                ) : null}
              </>
            ) : null}
          </div>
        </div>
      ) : null}
      <div
        className="lynn-data-table-scroll"
        style={maxHeight != null ? { maxHeight } : undefined}
        tabIndex={maxHeight != null ? 0 : undefined}
        role={maxHeight != null ? 'region' : undefined}
        aria-label={maxHeight != null ? ariaLabel ?? 'Table' : undefined}
      >
        <table className="lynn-data-table-table" aria-label={ariaLabel} aria-busy={loading || undefined}>
          <thead>
            <tr>
              {selectable ? (
                <th scope="col" className="lynn-data-table-check">
                  <input
                    ref={headCheck}
                    type="checkbox"
                    className="lynn-data-table-checkbox"
                    aria-label="Select all rows"
                    checked={allChecked}
                    disabled={loading || allKeys.length === 0}
                    onChange={toggleAll}
                  />
                </th>
              ) : null}
              {visible.map((column) => {
                const active = sort?.key === column.key;
                const direction = active ? sort.direction : null;
                const items = columnMenu ? menuItemsFor(column) : [];
                return (
                  <th
                    key={column.key}
                    style={column.width ? { width: column.width } : undefined}
                    className={[
                      column.align ? `lynn-data-table-${column.align}` : null,
                      column.sortable ? 'lynn-data-table-sortable' : null,
                      direction === 'asc' ? 'lynn-data-table-asc' : null,
                      direction === 'desc' ? 'lynn-data-table-desc' : null,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-sort={
                      direction === 'asc'
                        ? 'ascending'
                        : direction === 'desc'
                          ? 'descending'
                          : column.sortable
                            ? 'none'
                            : undefined
                    }
                    scope="col"
                  >
                    <span className="lynn-data-table-th">
                      {column.sortable ? (
                        <button
                          type="button"
                          className="lynn-data-table-sort-button"
                          onClick={() => cycle(column.key)}
                        >
                          {column.label}
                          <span className="lynn-data-table-sort-icon" aria-hidden="true">
                            {direction === 'asc' ? (
                              <IconChevronUp size={12} />
                            ) : direction === 'desc' ? (
                              <IconChevronDown size={12} />
                            ) : (
                              <IconArrowsSort size={12} />
                            )}
                          </span>
                        </button>
                      ) : (
                        column.label
                      )}
                      {items.length > 0 ? (
                        <>
                          <button
                            type="button"
                            ref={(el) => {
                              menuAnchors.current[column.key] = el;
                            }}
                            className="lynn-data-table-colmenu"
                            aria-haspopup="menu"
                            aria-expanded={menuFor === column.key}
                            aria-label={`${labelText(column.label, column.key)} column menu`}
                            onClick={() => setMenuFor(menuFor === column.key ? null : column.key)}
                          >
                            <ShellIcon.Dots size={14} />
                          </button>
                          {menuFor === column.key ? (
                            <FloatingMenu
                              anchorRef={{ current: menuAnchors.current[column.key] } as React.RefObject<HTMLElement>}
                              label={`${labelText(column.label, column.key)} column`}
                              onClose={closeMenu}
                              items={items}
                            />
                          ) : null}
                        </>
                      ) : null}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: loadingRows }, (_, i) => (
                <tr key={`sk-${i}`} className="lynn-data-table-skeleton-row" aria-hidden="true">
                  {Array.from({ length: colSpan }, (_, c) => (
                    <td key={c}>
                      <span className="lynn-data-table-skeleton" style={{ width: `${55 + ((i * 7 + c * 13) % 35)}%` }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : sorted.length === 0 ? (
              <tr>
                <td className="lynn-data-table-empty" colSpan={colSpan}>
                  {emptyText}
                </td>
              </tr>
            ) : (
              sorted.map(({ row, index, key }) => {
                const isSel = selectable && selectedSet.has(key);
                return (
                  <tr key={key} className={isSel ? 'lynn-data-table-selected' : undefined}>
                    {selectable ? (
                      <td className="lynn-data-table-check">
                        <input
                          type="checkbox"
                          className="lynn-data-table-checkbox"
                          aria-label={rowLabel ? rowLabel(row, index) : `Select row ${index + 1}`}
                          checked={isSel}
                          onChange={() => toggleRow(key)}
                        />
                      </td>
                    ) : null}
                    {visible.map((column) => {
                      const custom = renderCell?.(row, column);
                      const value = row[column.key];
                      return (
                        <td
                          key={column.key}
                          className={
                            column.align
                              ? `lynn-data-table-${column.align}`
                              : undefined
                          }
                        >
                          {custom !== undefined
                            ? custom
                            : value === null || value === undefined
                              ? '-'
                              : String(value)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <span className="lynn-data-table-live" role="status" aria-live="polite">
        {loading ? 'Loading' : announce}
      </span>
    </div>
  );
}

function labelText(label: ReactNode, fallback: string): string {
  return typeof label === 'string' || typeof label === 'number' ? String(label) : fallback;
}
