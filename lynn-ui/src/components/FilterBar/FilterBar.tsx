import type { CSSProperties, ReactNode } from 'react';
import { Dropdown } from '../Dropdown/Dropdown.js';
import { SearchInput } from '../SearchInput/SearchInput.js';
import { ShellIcon } from '../AppShell/shellIcons.js';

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
export function FilterBar(props: FilterBarProps) {
  const {
    filters,
    onFilterChange,
    search,
    onSearchChange,
    searchPlaceholder = 'Search',
    onClear,
    resultCount,
    children,
    ariaLabel = 'Filters',
    className,
    style,
  } = props;

  const applied = filters.filter((f) => f.value != null);
  const hasAny = applied.length > 0 || !!search;
  const clearAll = () => {
    if (onClear) onClear();
    else applied.forEach((f) => onFilterChange(f.id, null));
    if (search) onSearchChange?.('');
  };
  const classes = ['lynn-filterbar', className].filter(Boolean).join(' ');

  return (
    <div className={classes} style={style} role="group" aria-label={ariaLabel}>
      <div className="lynn-filterbar-row">
        {onSearchChange ? (
          <SearchInput
            value={search ?? ''}
            onChange={onSearchChange}
            placeholder={searchPlaceholder}
            ariaLabel={searchPlaceholder}
            className="lynn-filterbar-search"
          />
        ) : null}
        {filters.map((f) => (
          <Dropdown
            key={f.id}
            className="lynn-filterbar-dd"
            value={f.value}
            options={f.options}
            placeholder={f.label}
            ariaLabel={f.label}
            onChange={(v) => onFilterChange(f.id, v)}
          />
        ))}
        {children}
      </div>
      {hasAny || resultCount != null ? (
        <div className="lynn-filterbar-applied">
          {applied.map((f) => {
            const opt = f.options.find((o) => o.value === f.value);
            return (
              <span className="lynn-filterbar-chip" key={f.id}>
                <span className="lynn-filterbar-chip-name">{f.label}:</span>
                {opt?.label ?? f.value}
                <button
                  type="button"
                  className="lynn-filterbar-chip-x"
                  aria-label={`Remove filter ${f.label}: ${opt?.label ?? f.value}`}
                  onClick={() => onFilterChange(f.id, null)}
                >
                  <ShellIcon.Close size={12} />
                </button>
              </span>
            );
          })}
          {hasAny ? (
            <button type="button" className="lynn-filterbar-clear" onClick={clearAll}>
              Clear all
            </button>
          ) : null}
          {resultCount != null ? (
            <span className="lynn-filterbar-count" role="status" aria-live="polite">
              {resultCount.toLocaleString()} {resultCount === 1 ? 'result' : 'results'}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
