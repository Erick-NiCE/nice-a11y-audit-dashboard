import { useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
import { cx, useControllable, useField } from '../FormField/internal.js';

export interface ToggleOption {
  value: string;
  /** Visible text. Omit for an icon-only option (then `ariaLabel` is required). */
  label?: ReactNode;
  icon?: ReactNode;
  /** Accessible name for an icon-only option. */
  ariaLabel?: string;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  options: ToggleOption[];
  /** `single` is a segmented control (one on, like radios); `multiple` is a row of independent toggles. */
  type?: 'single' | 'multiple';
  /** Controlled value: a string for single, a string array for multiple. */
  value?: string | string[] | null;
  defaultValue?: string | string[] | null;
  /** Called with the new value (string, or array for multiple). */
  onChange?: (value: string | string[]) => void;
  /** Single only: let a click on the selected option clear it. Off by default. */
  allowEmpty?: boolean;
  size?: 'sm' | 'md';
  /** Accent of the selected segment. */
  tone?: AccentColor;
  /** Fill the container, segments share the width equally. */
  stretch?: boolean;
  disabled?: boolean;
  /** Accessible name when there is no FormField label. */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * A segmented control for choosing one option, or a row of toggles for
 * choosing several. Also covers Agentic's `SegmentedToggle`.
 *
 * `single` is an ARIA radio group: one tab stop, ArrowLeft and ArrowRight move
 * AND select, Home and End jump. `multiple` is a group of `aria-pressed`
 * buttons: arrows move focus, Space or Enter toggles. Selected segments are
 * filled and carry `aria-checked` or `aria-pressed`, so the state is not just a
 * color change.
 *
 * Usage: `<ToggleGroup ariaLabel="View" options={[{value:'list',label:'List'},
 * {value:'grid',label:'Grid'}]} value={v} onChange={setV} />`. Icon-only options
 * need `ariaLabel` on each option.
 *
 * Don't: don't use it to switch panels of content, that is `Tabs` or `TabPanels`;
 * and don't give it more than about five options, it stops fitting a row.
 */
export function ToggleGroup(props: ToggleGroupProps) {
  const {
    options,
    type = 'single',
    value,
    defaultValue,
    onChange,
    allowEmpty = false,
    size = 'md',
    tone = 'blue',
    stretch = false,
    disabled,
    ariaLabel,
    className,
    style,
  } = props;

  const field = useField();
  const isDisabled = disabled ?? field?.disabled ?? false;
  const multiple = type === 'multiple';
  const toArr = (v: string | string[] | null | undefined): string[] =>
    v == null ? [] : Array.isArray(v) ? v : [v];
  const [current, setCurrent] = useControllable<string[]>(
    value === undefined ? undefined : toArr(value),
    toArr(defaultValue),
    (next) => onChange?.(multiple ? next : (next[0] ?? ''))
  );
  const rootRef = useRef<HTMLDivElement>(null);

  const enabled = options.filter((o) => !o.disabled);
  const focusIndex = (i: number) =>
    rootRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')[i]?.focus();

  // The roving tab stop: the selected enabled option, else the first enabled one.
  const stopValue =
    enabled.find((o) => current.includes(o.value))?.value ?? enabled[0]?.value;

  const choose = (opt: ToggleOption) => {
    if (multiple) {
      setCurrent(
        current.includes(opt.value)
          ? current.filter((v) => v !== opt.value)
          : [...current, opt.value]
      );
    } else if (current.includes(opt.value)) {
      if (allowEmpty) setCurrent([]);
    } else {
      setCurrent([opt.value]);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, opt: ToggleOption) => {
    const i = enabled.findIndex((o) => o.value === opt.value);
    let target = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (i + 1) % enabled.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      target = (i - 1 + enabled.length) % enabled.length;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = enabled.length - 1;
    if (target < 0) return;
    event.preventDefault();
    focusIndex(target);
    if (!multiple) setCurrent([enabled[target].value]);
  };

  return (
    <div
      ref={rootRef}
      role={multiple ? 'group' : 'radiogroup'}
      aria-label={field ? undefined : ariaLabel}
      aria-labelledby={field ? field.labelId : undefined}
      aria-describedby={field?.describedBy}
      className={cx(
        'lynn-togglegroup',
        `lynn-togglegroup-${size}`,
        `lynn-togglegroup-tone-${tone}`,
        stretch && 'lynn-togglegroup-stretch',
        className
      )}
      style={style}
    >
      {options.map((opt) => {
        const on = current.includes(opt.value);
        const off = isDisabled || opt.disabled;
        return (
          <button
            key={opt.value}
            type="button"
            role={multiple ? undefined : 'radio'}
            aria-checked={multiple ? undefined : on}
            aria-pressed={multiple ? on : undefined}
            aria-label={opt.ariaLabel}
            disabled={off}
            tabIndex={opt.value === stopValue ? 0 : -1}
            className={cx('lynn-togglegroup-item', on && 'lynn-togglegroup-item-on')}
            onClick={() => choose(opt)}
            onKeyDown={(event) => onKeyDown(event, opt)}
          >
            {opt.icon != null ? <span className="lynn-togglegroup-icon">{opt.icon}</span> : null}
            {opt.label != null ? <span>{opt.label}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
