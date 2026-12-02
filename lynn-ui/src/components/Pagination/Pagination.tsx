import type { CSSProperties } from 'react';
import { Dropdown } from '../Dropdown/Dropdown.js';
import { ShellIcon } from '../AppShell/shellIcons.js';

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

function range(from: number, to: number) {
  const out: number[] = [];
  for (let i = from; i <= to; i++) out.push(i);
  return out;
}

/** Page numbers with `null` standing for an ellipsis. */
function pages(page: number, count: number, siblings: number): (number | null)[] {
  const total = siblings * 2 + 5;
  if (count <= total) return range(1, count);
  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, count);
  const showLeft = left > 2;
  const showRight = right < count - 1;
  if (!showLeft && showRight) return [...range(1, 3 + siblings * 2), null, count];
  if (showLeft && !showRight) return [1, null, ...range(count - (2 + siblings * 2), count)];
  return [1, null, ...range(left, right), null, count];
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
export function Pagination(props: PaginationProps) {
  const {
    page: pageProp,
    onPageChange,
    pageCount: pageCountProp,
    total,
    pageSize = 10,
    pageSizeOptions,
    onPageSizeChange,
    siblings = 1,
    ariaLabel = 'Pagination',
    className,
    style,
  } = props;

  const count = Math.max(1, pageCountProp ?? Math.ceil((total ?? 0) / pageSize));
  const page = Math.min(Math.max(1, pageProp), count);
  const items = pages(page, count, siblings);
  const classes = ['lynn-pagination', className].filter(Boolean).join(' ');
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = total != null ? Math.min(page * pageSize, total) : 0;

  return (
    <nav className={classes} style={style} aria-label={ariaLabel}>
      {total != null ? (
        <p className="lynn-pagination-summary" role="status" aria-live="polite">
          Showing {from.toLocaleString()} to {to.toLocaleString()} of {total.toLocaleString()}
        </p>
      ) : (
        <p className="lynn-pagination-summary" role="status" aria-live="polite">
          Page {page} of {count}
        </p>
      )}
      <div className="lynn-pagination-controls">
        {pageSizeOptions && onPageSizeChange ? (
          <Dropdown
            className="lynn-pagination-size"
            value={String(pageSize)}
            options={pageSizeOptions.map((n) => ({ value: String(n), label: `${n} per page` }))}
            ariaLabel="Rows per page"
            onChange={(v) => onPageSizeChange(Number(v))}
          />
        ) : null}
        <ul className="lynn-pagination-list">
          <li>
            <button
              type="button"
              className="lynn-pagination-btn"
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
            >
              <ShellIcon.ChevronLeft />
            </button>
          </li>
          {items.map((p, i) =>
            p == null ? (
              <li key={`gap-${i}`} className="lynn-pagination-gap" aria-hidden="true">
                ...
              </li>
            ) : (
              <li key={p}>
                <button
                  type="button"
                  className={`lynn-pagination-btn${p === page ? ' lynn-pagination-current' : ''}`}
                  aria-label={`Page ${p}`}
                  aria-current={p === page ? 'page' : undefined}
                  onClick={() => onPageChange(p)}
                >
                  {p}
                </button>
              </li>
            )
          )}
          <li>
            <button
              type="button"
              className="lynn-pagination-btn"
              aria-label="Next page"
              disabled={page >= count}
              onClick={() => onPageChange(page + 1)}
            >
              <ShellIcon.ChevronRight />
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
