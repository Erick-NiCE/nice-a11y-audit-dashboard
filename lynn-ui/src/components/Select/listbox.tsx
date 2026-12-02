/**
 * Internal listbox popup shared by Select and Autocomplete. Not exported from
 * the package. Focus never moves into it: the owner (a button or an input)
 * keeps focus and points `aria-activedescendant` at the active option's id.
 */
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { IconCheck } from '../../icons/icons.js';
import { cx } from '../FormField/internal.js';

export interface ListboxOption {
  value: string;
  label: string;
  /** Muted second line. */
  description?: string;
  disabled?: boolean;
}

export const optionId = (listId: string, index: number) => `${listId}-opt-${index}`;

export interface ListboxProps {
  id: string;
  options: ListboxOption[];
  activeIndex: number;
  selected: string[];
  multiple?: boolean;
  onPick: (option: ListboxOption) => void;
  onActive: (index: number) => void;
  ariaLabel?: string;
  labelledBy?: string;
  /** Shown instead of options when there are none. */
  empty?: ReactNode;
  className?: string;
  placement?: 'bottom' | 'top';
}

export function Listbox(props: ListboxProps) {
  const {
    id,
    options,
    activeIndex,
    selected,
    multiple,
    onPick,
    onActive,
    ariaLabel,
    labelledBy,
    empty,
    className,
    placement = 'bottom',
  } = props;
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const node = ref.current?.querySelector<HTMLElement>(`#${CSS.escape(optionId(id, activeIndex))}`);
    node?.scrollIntoView?.({ block: 'nearest' });
  }, [activeIndex, id]);

  return (
    <div className={cx('lynn-listbox', `lynn-listbox-${placement}`, className)}>
      {options.length === 0 ? (
        <p className="lynn-listbox-empty">{empty}</p>
      ) : (
        <ul
          ref={ref}
          id={id}
          role="listbox"
          className="lynn-listbox-list"
          aria-label={ariaLabel}
          aria-labelledby={labelledBy}
          aria-multiselectable={multiple || undefined}
        >
          {options.map((option, index) => {
            const isSelected = selected.includes(option.value);
            return (
              <li
                key={option.value}
                id={optionId(id, index)}
                role="option"
                aria-selected={isSelected}
                aria-disabled={option.disabled || undefined}
                className={cx(
                  'lynn-listbox-option',
                  index === activeIndex && 'lynn-listbox-option-active',
                  isSelected && 'lynn-listbox-option-selected',
                  option.disabled && 'lynn-listbox-option-disabled'
                )}
                // mousedown + preventDefault: the owner keeps focus.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  if (!option.disabled) onPick(option);
                }}
                onMouseMove={() => {
                  if (!option.disabled && index !== activeIndex) onActive(index);
                }}
              >
                <span className="lynn-listbox-mark" aria-hidden="true">
                  {isSelected ? <IconCheck size={14} /> : null}
                </span>
                <span className="lynn-listbox-text">
                  <span className="lynn-listbox-label">{option.label}</span>
                  {option.description != null ? (
                    <span className="lynn-listbox-desc">{option.description}</span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Next enabled index from `from` in `dir`, or `from` when none. */
export function stepIndex(options: ListboxOption[], from: number, dir: 1 | -1): number {
  const n = options.length;
  if (n === 0) return -1;
  let i = from;
  for (let tries = 0; tries < n; tries++) {
    i = i + dir;
    if (i < 0 || i >= n) {
      return from;
    }
    if (!options[i].disabled) return i;
  }
  return from;
}

export const firstEnabled = (options: ListboxOption[]) => options.findIndex((o) => !o.disabled);
export const lastEnabled = (options: ListboxOption[]) => {
  for (let i = options.length - 1; i >= 0; i--) if (!options[i].disabled) return i;
  return -1;
};
