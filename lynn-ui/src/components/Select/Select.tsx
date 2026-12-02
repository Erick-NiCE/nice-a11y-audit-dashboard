import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { IconChevronDown } from '../../icons/icons.js';
import { cx, mergeRefs, useControllable, useField } from '../FormField/internal.js';
import {
  Listbox,
  firstEnabled,
  lastEnabled,
  optionId,
  stepIndex,
} from './listbox.js';
import type { ListboxOption } from './listbox.js';

export type SelectOption = ListboxOption;

export interface SelectProps {
  options: SelectOption[];
  /** Controlled value. A string for single, a string array for `multiple`. */
  value?: string | string[] | null;
  defaultValue?: string | string[] | null;
  /** Called with the new value (string, or array when `multiple`). */
  onChange?: (value: string | string[]) => void;
  /** Allow several values. The list stays open while you pick. */
  multiple?: boolean;
  /** Adds a filter field at the top of the list. */
  searchable?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  invalid?: boolean;
  /** Submit the value in a form under this name. */
  name?: string;
  /** Accessible name when there is no FormField label. */
  ariaLabel?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

const typeaheadReset = 700;

/**
 * A single or multiple choice from a list, drawn as a button plus a listbox.
 *
 * Follows the ARIA select-only combobox pattern: the trigger is a
 * `role="combobox"` button that keeps focus, the popup is a `listbox`, and the
 * active option is announced through `aria-activedescendant`. Arrow keys move,
 * Home and End jump, Enter or Space picks, typing jumps to a match, Escape
 * closes and returns focus to the trigger. With `searchable` a filter field
 * takes focus inside the popup instead.
 *
 * Usage: `<FormField label="Region"><Select options={opts} value={v}
 * onChange={setV} /></FormField>`. Use it for more than about six options (fewer
 * is a `RadioGroup`) and when the user must pick from a known list. Use
 * `Autocomplete` when free text is also valid.
 *
 * Don't: don't put it in a container with `overflow: hidden` that is shorter than
 * the list, the popup is absolutely positioned and will be clipped; and don't
 * pass a `value` that is not in `options` and expect a message, the trigger just
 * shows the placeholder.
 */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(props, ref) {
  const {
    options,
    value,
    defaultValue,
    onChange,
    multiple = false,
    searchable = false,
    placeholder = 'Select',
    searchPlaceholder = 'Search',
    emptyText = 'No matches',
    disabled,
    invalid,
    name,
    ariaLabel,
    id,
    className,
    style,
  } = props;

  const field = useField();
  const generated = useId();
  const triggerId = id ?? field?.id ?? generated;
  const listId = `${triggerId}-list`;
  const isDisabled = disabled ?? field?.disabled ?? false;
  const isInvalid = invalid ?? field?.invalid ?? false;

  const toArray = (v: string | string[] | null | undefined): string[] =>
    v == null ? [] : Array.isArray(v) ? v : [v];
  const [current, setCurrent] = useControllable<string[]>(
    value === undefined ? undefined : toArray(value),
    toArray(defaultValue),
    (next) => onChange?.(multiple ? next : (next[0] ?? ''))
  );

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(-1);
  const [placement, setPlacement] = useState<'bottom' | 'top'>('bottom');
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const typeahead = useRef({ buffer: '', timer: 0 });

  const visible =
    searchable && query.trim() !== ''
      ? options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()))
      : options;

  const openList = (startAt?: 'first' | 'last') => {
    if (isDisabled) return;
    const selectedIndex = options.findIndex((o) => current.includes(o.value) && !o.disabled);
    setQuery('');
    setActive(
      startAt === 'last'
        ? lastEnabled(options)
        : startAt === 'first' || selectedIndex < 0
          ? firstEnabled(options)
          : selectedIndex
    );
    setOpen(true);
  };

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  useLayoutEffect(() => {
    if (!open) return;
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    const below = window.innerHeight - rect.bottom;
    setPlacement(below < 240 && rect.top > below ? 'top' : 'bottom');
  }, [open]);

  useEffect(() => {
    if (open && searchable) searchRef.current?.focus();
  }, [open, searchable]);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      const root = rootRef.current;
      if (root && event.target instanceof Node && !root.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  useEffect(() => () => window.clearTimeout(typeahead.current.timer), []);

  const pick = (option: SelectOption) => {
    if (multiple) {
      setCurrent(
        current.includes(option.value)
          ? current.filter((v) => v !== option.value)
          : [...current, option.value]
      );
    } else {
      setCurrent([option.value]);
      close();
    }
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key;

    if (!open) {
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ') {
        event.preventDefault();
        openList(key === 'ArrowUp' ? 'last' : undefined);
      } else if (key.length === 1 && !searchable) {
        event.preventDefault();
        openList();
        handleTypeahead(key);
      }
      return;
    }

    switch (key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive(active < 0 ? firstEnabled(visible) : stepIndex(visible, active, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActive(active < 0 ? lastEnabled(visible) : stepIndex(visible, active, -1));
        break;
      case 'Home':
        if (searchable) return;
        event.preventDefault();
        setActive(firstEnabled(visible));
        break;
      case 'End':
        if (searchable) return;
        event.preventDefault();
        setActive(lastEnabled(visible));
        break;
      case 'Enter':
        event.preventDefault();
        if (visible[active]) pick(visible[active]);
        break;
      case ' ':
        if (searchable || typeahead.current.buffer) {
          if (!searchable) handleTypeahead(' ');
          return;
        }
        event.preventDefault();
        if (visible[active]) pick(visible[active]);
        break;
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        close();
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        if (key.length === 1 && !searchable) {
          event.preventDefault();
          handleTypeahead(key);
        }
    }
  };

  function handleTypeahead(char: string) {
    const ta = typeahead.current;
    window.clearTimeout(ta.timer);
    ta.buffer += char.toLowerCase();
    ta.timer = window.setTimeout(() => (ta.buffer = ''), typeaheadReset);
    const from = ta.buffer.length === 1 ? Math.max(active, -1) + 1 : Math.max(active, 0);
    const order = [...options.keys()].map((i) => (i + from) % options.length);
    const hit = order.find(
      (i) => !options[i].disabled && options[i].label.toLowerCase().startsWith(ta.buffer)
    );
    if (hit != null) setActive(hit);
  }

  const labels = current
    .map((v) => options.find((o) => o.value === v)?.label)
    .filter((l): l is string => l != null);
  const display =
    labels.length === 0
      ? null
      : multiple && labels.length > 2
        ? `${labels.length} selected`
        : labels.join(', ');

  const activeDescendant = open && active >= 0 && visible[active] ? optionId(listId, active) : undefined;

  return (
    <div
      ref={rootRef}
      className={cx('lynn-select', open && 'lynn-select-open', className)}
      style={style}
    >
      <button
        ref={mergeRefs(ref, triggerRef)}
        id={triggerId}
        type="button"
        role="combobox"
        className={cx(
          'lynn-control lynn-select-trigger',
          isInvalid && 'lynn-control-invalid',
          isDisabled && 'lynn-control-disabled'
        )}
        disabled={isDisabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={searchable ? undefined : activeDescendant}
        aria-label={field ? undefined : ariaLabel}
        aria-describedby={field?.describedBy}
        aria-invalid={isInvalid || undefined}
        aria-required={field?.required || undefined}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span className={cx('lynn-select-value', display == null && 'lynn-select-placeholder')}>
          {display ?? placeholder}
        </span>
        <IconChevronDown size={16} className="lynn-select-arrow" />
      </button>

      {name != null
        ? (current.length ? current : ['']).map((v) => (
            <input key={v} type="hidden" name={multiple ? `${name}[]` : name} value={v} />
          ))
        : null}

      {open ? (
        <div className={cx('lynn-select-popup', `lynn-select-popup-${placement}`)}>
          {searchable ? (
            <div className="lynn-select-search">
              <input
                ref={searchRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={activeDescendant}
                aria-label={searchPlaceholder}
                className="lynn-select-search-input"
                placeholder={searchPlaceholder}
                value={query}
                autoComplete="off"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
              />
            </div>
          ) : null}
          <Listbox
            id={listId}
            options={visible}
            activeIndex={active}
            selected={current}
            multiple={multiple}
            onPick={pick}
            onActive={setActive}
            ariaLabel={field ? undefined : ariaLabel}
            labelledBy={field?.labelId}
            empty={emptyText}
          />
          <span className="lynn-visually-hidden" aria-live="polite">
            {searchable && query !== '' ? `${visible.length} results` : ''}
          </span>
        </div>
      ) : null}
    </div>
  );
});
