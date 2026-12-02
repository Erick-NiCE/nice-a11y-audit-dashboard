import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useControllable } from '../Calendar/useControllable.js';
import { ChevronLeftIcon, ChevronRightIcon, ChevronsLeftIcon, ChevronsRightIcon, SearchIcon } from '../Calendar/icons.js';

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
export function TransferList(props: TransferListProps) {
  const {
    items,
    value,
    defaultValue = [],
    onChange,
    sourceTitle = 'Available',
    targetTitle = 'Selected',
    searchable = false,
    listHeight = 220,
    disabled = false,
    className,
    style,
  } = props;

  const uid = useId();
  const [chosen, setChosen] = useControllable<string[]>(value, defaultValue, onChange);
  const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);

  const target = useMemo(() => chosen.filter((id) => byId.has(id)), [chosen, byId]);
  const targetSet = useMemo(() => new Set(target), [target]);
  const source = useMemo(() => items.filter((i) => !targetSet.has(i.id)), [items, targetSet]);
  const targetItems = useMemo(() => target.map((id) => byId.get(id)!), [target, byId]);

  const [checkedSrc, setCheckedSrc] = useState<Set<string>>(new Set());
  const [checkedTgt, setCheckedTgt] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState('');

  // Drop checks for rows that moved or vanished.
  useEffect(() => {
    setCheckedSrc((c) => new Set([...c].filter((id) => source.some((i) => i.id === id))));
    setCheckedTgt((c) => new Set([...c].filter((id) => targetSet.has(id))));
  }, [source, targetSet]);

  const move = (ids: string[], toTarget: boolean) => {
    if (!ids.length) return;
    const next = toTarget ? [...target, ...ids] : target.filter((id) => !ids.includes(id));
    setChosen(next);
    setStatus(`${ids.length} ${ids.length === 1 ? 'item' : 'items'} moved to ${toTarget ? targetTitle : sourceTitle}`);
  };

  const enabled = (list: TransferItem[]) => list.filter((i) => !i.disabled).map((i) => i.id);
  const srcChecked = [...checkedSrc];
  const tgtChecked = [...checkedTgt];

  const list = (
    title: string,
    rows: TransferItem[],
    checked: Set<string>,
    setChecked: (s: Set<string>) => void,
    side: 'src' | 'tgt',
  ) => (
    <TransferPane
      key={side}
      id={`${uid}-${side}`}
      title={title}
      rows={rows}
      checked={checked}
      setChecked={setChecked}
      searchable={searchable}
      height={listHeight}
      disabled={disabled}
      onMoveOne={(id) => move([id], side === 'src')}
    />
  );

  const btn = (label: string, icon: JSX.Element, onClick: () => void, off: boolean) => (
    <button
      type="button"
      className="lynn-transfer-btn"
      aria-label={label}
      title={label}
      disabled={disabled || off}
      onClick={onClick}
    >
      {icon}
    </button>
  );

  return (
    <div
      className={['lynn-transfer', className].filter(Boolean).join(' ')}
      style={style}
      role="group"
      aria-label={props['aria-label'] ?? 'Transfer list'}
    >
      {list(sourceTitle, source, checkedSrc, setCheckedSrc, 'src')}
      <div className="lynn-transfer-actions">
        {btn(`Move all to ${targetTitle}`, <ChevronsRightIcon size={16} />, () => move(enabled(source), true), !enabled(source).length)}
        {btn(`Move checked to ${targetTitle}`, <ChevronRightIcon size={16} />, () => move(srcChecked, true), !srcChecked.length)}
        {btn(`Move checked to ${sourceTitle}`, <ChevronLeftIcon size={16} />, () => move(tgtChecked, false), !tgtChecked.length)}
        {btn(`Move all to ${sourceTitle}`, <ChevronsLeftIcon size={16} />, () => move(enabled(targetItems), false), !enabled(targetItems).length)}
      </div>
      {list(targetTitle, targetItems, checkedTgt, setCheckedTgt, 'tgt')}
      <p className="lynn-visually-hidden" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}

interface PaneProps {
  id: string;
  title: string;
  rows: TransferItem[];
  checked: Set<string>;
  setChecked: (s: Set<string>) => void;
  searchable: boolean;
  height: number;
  disabled: boolean;
  onMoveOne: (id: string) => void;
}

function TransferPane(p: PaneProps) {
  const { id, title, rows, checked, setChecked, searchable, height, disabled, onMoveOne } = p;
  const [query, setQuery] = useState('');
  const allRef = useRef<HTMLInputElement>(null);

  const visible = useMemo(
    () => rows.filter((r) => r.label.toLowerCase().includes(query.trim().toLowerCase())),
    [rows, query],
  );
  const selectable = visible.filter((r) => !r.disabled);
  const nChecked = selectable.filter((r) => checked.has(r.id)).length;
  const all = selectable.length > 0 && nChecked === selectable.length;

  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = nChecked > 0 && !all;
  }, [nChecked, all]);

  return (
    <section className="lynn-transfer-pane" aria-labelledby={`${id}-h`}>
      <header className="lynn-transfer-head">
        <label className="lynn-transfer-all">
          <input
            ref={allRef}
            type="checkbox"
            className="lynn-transfer-check"
            checked={all}
            disabled={disabled || selectable.length === 0}
            aria-label={`Select all in ${title}`}
            onChange={(event) => {
              const next = new Set(checked);
              selectable.forEach((r) => (event.target.checked ? next.add(r.id) : next.delete(r.id)));
              setChecked(next);
            }}
          />
          <span className="lynn-transfer-title" id={`${id}-h`}>
            {title}
          </span>
        </label>
        <span className="lynn-transfer-count">
          {checked.size ? `${checked.size}/${rows.length}` : rows.length}
        </span>
      </header>
      {searchable ? (
        <div className="lynn-transfer-search">
          <SearchIcon size={14} />
          <input
            type="search"
            className="lynn-transfer-search-input"
            placeholder="Filter"
            aria-label={`Filter ${title}`}
            value={query}
            disabled={disabled}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      ) : null}
      <ul className="lynn-transfer-list" style={{ height }} aria-label={title}>
        {visible.length === 0 ? (
          <li className="lynn-transfer-empty">{rows.length === 0 ? 'Nothing here' : 'No matches'}</li>
        ) : null}
        {visible.map((r) => (
          <li key={r.id} className="lynn-transfer-row" onDoubleClick={() => !disabled && !r.disabled && onMoveOne(r.id)}>
            <label className={r.disabled ? 'lynn-transfer-item lynn-transfer-item-disabled' : 'lynn-transfer-item'}>
              <input
                type="checkbox"
                className="lynn-transfer-check"
                checked={checked.has(r.id)}
                disabled={disabled || r.disabled}
                onChange={(event) => {
                  const next = new Set(checked);
                  event.target.checked ? next.add(r.id) : next.delete(r.id);
                  setChecked(next);
                }}
              />
              <span>{r.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
