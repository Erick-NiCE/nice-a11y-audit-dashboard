import { useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
import { Chip } from '../Chip/Chip.js';
import { cx, useControllable, useField } from '../FormField/internal.js';

export interface ChipItem {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  /** Mark this one as invalid (a recipient that failed validation). */
  invalid?: boolean;
}

export interface ChipGroupProps {
  items: ChipItem[];
  /** `none` static tags, `single` pick one, `multiple` pick any (a filter row). */
  selectionMode?: 'none' | 'single' | 'multiple';
  /** Controlled selected values. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Adds an x to each chip. Called with the value to remove; you own the `items` array. */
  onRemove?: (value: string) => void;
  /** Adds a "Clear all" button after the chips. */
  onClearAll?: () => void;
  /** Collapse to this many chips with a "+N more" toggle. */
  maxVisible?: number;
  tone?: AccentColor;
  size?: 'sm' | 'md';
  disabled?: boolean;
  /** Accessible name when there is no FormField label. */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * A wrapping set of Chips with selection, removal and overflow handled once.
 *
 * Renders `role="group"`. Filter use: `selectionMode="multiple"`. Tags or
 * recipients: `onRemove` (plus `onClearAll`). When a chip is removed, focus moves
 * to the next chip, then the previous, then the group itself, so keyboard users
 * never land on `<body>`. A polite live region announces removals.
 *
 * Usage: `<ChipGroup ariaLabel="Filters" items={items} selectionMode="multiple"
 * value={v} onChange={setV} />`. With `maxVisible` the remainder collapses behind
 * a `+N more` button (`aria-expanded`).
 *
 * Don't: don't mix `selectionMode` with `onRemove` on the same group unless you
 * mean selectable-and-deletable chips; and don't mutate `items` inside `onRemove`
 * without also dropping the value from `value`, it stays selected in the data.
 */
export function ChipGroup(props: ChipGroupProps) {
  const {
    items,
    selectionMode = 'none',
    value,
    defaultValue = [],
    onChange,
    onRemove,
    onClearAll,
    maxVisible,
    tone = 'blue',
    size = 'md',
    disabled,
    ariaLabel,
    className,
    style,
  } = props;

  const field = useField();
  const isDisabled = disabled ?? field?.disabled ?? false;
  const [selected, setSelected] = useControllable<string[]>(value, defaultValue, onChange);
  const [expanded, setExpanded] = useState(false);
  const [announce, setAnnounce] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);

  const collapsed = maxVisible != null && !expanded && items.length > maxVisible;
  const shown = collapsed ? items.slice(0, maxVisible) : items;
  const hidden = items.length - shown.length;

  const toggle = (v: string, on: boolean) => {
    if (selectionMode === 'single') setSelected(on ? [v] : []);
    else setSelected(on ? [...selected.filter((x) => x !== v), v] : selected.filter((x) => x !== v));
  };

  const remove = (item: ChipItem, index: number) => {
    setAnnounce(`${item.label} removed`);
    onRemove?.(item.value);
    // After the parent re-renders, hand focus to a neighbour.
    window.setTimeout(() => {
      const root = rootRef.current;
      if (!root) return;
      const mains = [...root.querySelectorAll<HTMLElement>('.lynn-chip')].map((chip) =>
        chip.querySelector<HTMLElement>('button:not(:disabled)')
      );
      (mains[index] ?? mains[index - 1] ?? root)?.focus();
    }, 0);
  };

  return (
    <div
      ref={rootRef}
      role="group"
      tabIndex={-1}
      aria-label={field ? undefined : ariaLabel}
      aria-labelledby={field ? field.labelId : undefined}
      aria-describedby={field?.describedBy}
      className={cx('lynn-chipgroup', className)}
      style={style}
    >
      {shown.map((item, index) => (
        <Chip
          key={item.value}
          icon={item.icon}
          tone={tone}
          size={size}
          invalid={item.invalid}
          disabled={isDisabled || item.disabled}
          selected={selectionMode !== 'none' ? selected.includes(item.value) : undefined}
          onSelectedChange={
            selectionMode !== 'none' ? (on) => toggle(item.value, on) : undefined
          }
          onRemove={onRemove ? () => remove(item, index) : undefined}
        >
          {item.label}
        </Chip>
      ))}
      {hidden > 0 || (maxVisible != null && expanded && items.length > maxVisible) ? (
        <button
          type="button"
          className="lynn-chipgroup-more"
          aria-expanded={expanded}
          onClick={() => setExpanded((on) => !on)}
        >
          {expanded ? 'Show less' : `+${hidden} more`}
        </button>
      ) : null}
      {onClearAll && items.length > 0 ? (
        <button type="button" className="lynn-chipgroup-more" disabled={isDisabled} onClick={onClearAll}>
          Clear all
        </button>
      ) : null}
      <span className="lynn-visually-hidden" aria-live="polite">
        {announce}
      </span>
    </div>
  );
}
