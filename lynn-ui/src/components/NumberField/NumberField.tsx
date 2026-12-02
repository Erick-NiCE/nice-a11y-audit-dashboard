import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  cx,
  IconMinus,
  IconPlus,
  mergeRefs,
  useControllable,
  useField,
} from '../FormField/internal.js';

export interface NumberFieldProps {
  /** Controlled value. `null` is empty. */
  value?: number | null;
  defaultValue?: number | null;
  /** Called with the committed number, or `null` when cleared. Fires on blur, Enter, stepper or arrow key. */
  onChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** Size of one step. Shift multiplies it by 10; PageUp and PageDown step by 10. */
  step?: number;
  /** Decimal places to round to. Defaults to the places in `step`. */
  precision?: number;
  /** Text after the number, outside the field's value ("%", "px", "min"). */
  unit?: string;
  /** Hide the minus and plus buttons. The keyboard still steps. */
  hideSteppers?: boolean;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  name?: string;
  ariaLabel?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

const decimals = (n: number) => {
  const s = String(n);
  const i = s.indexOf('.');
  return i < 0 ? 0 : s.length - i - 1;
};

/**
 * A number input with minus and plus steppers.
 *
 * A `role="spinbutton"` text input, not `type="number"`: it gives one behavior
 * across browsers (no scroll-wheel changes, no "e" characters, no spinner
 * chrome), announces `aria-valuenow`/`min`/`max` to assistive technology, and
 * keeps typing forgiving. The text is parsed and clamped to `min`/`max` and
 * rounded to `precision` when committed (blur or Enter), so half-typed values
 * like "1." are never rejected mid-keystroke.
 *
 * Keys: ArrowUp and ArrowDown step, Shift or PageUp and PageDown step by 10,
 * Home and End jump to `min` and `max` when set.
 *
 * Usage: `<FormField label="Seats"><NumberField value={n} onChange={setN}
 * min={1} max={50} /></FormField>`. The stepper buttons are skipped by Tab (the
 * arrow keys are the keyboard path) but are named for touch and screen readers.
 *
 * Don't: don't use it for ids, phone numbers or card numbers, those are text.
 * And don't set `max` below `min`.
 */
export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(
  function NumberField(props, ref) {
    const {
      value,
      defaultValue = null,
      onChange,
      min,
      max,
      step = 1,
      precision,
      unit,
      hideSteppers = false,
      placeholder,
      disabled,
      readOnly = false,
      invalid,
      name,
      ariaLabel,
      id,
      className,
      style,
    } = props;

    const field = useField();
    const generated = useId();
    const inputId = id ?? field?.id ?? generated;
    const isDisabled = disabled ?? field?.disabled ?? false;
    const isInvalid = invalid ?? field?.invalid ?? false;
    const places = precision ?? decimals(step);

    const [num, setNum] = useControllable<number | null>(value, defaultValue, onChange);
    const format = (n: number | null) => (n == null ? '' : n.toFixed(places));
    const [text, setText] = useState(format(num));
    const inputRef = useRef<HTMLInputElement>(null);
    const editing = useRef(false);

    // Follow outside changes to the value, but never overwrite what is being typed.
    useEffect(() => {
      if (!editing.current) setText(format(num));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [num, places]);

    const clamp = (n: number) => {
      let v = n;
      if (min != null) v = Math.max(min, v);
      if (max != null) v = Math.min(max, v);
      return Number(v.toFixed(places));
    };

    const commit = (raw: string) => {
      const trimmed = raw.trim().replace(',', '.');
      if (trimmed === '' || trimmed === '-' || trimmed === '.') {
        setNum(null);
        setText('');
        return;
      }
      const parsed = Number(trimmed);
      if (Number.isNaN(parsed)) {
        setText(format(num));
        return;
      }
      const next = clamp(parsed);
      setNum(next);
      setText(format(next));
    };

    const stepBy = (direction: 1 | -1, multiplier = 1) => {
      if (isDisabled || readOnly) return;
      const base = num ?? (min != null && min > 0 ? min - step * direction : 0);
      const next = clamp(base + direction * step * multiplier);
      setNum(next);
      setText(format(next));
    };

    const atMin = min != null && num != null && num <= min;
    const atMax = max != null && num != null && num >= max;

    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      const mult = event.shiftKey ? 10 : 1;
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          stepBy(1, mult);
          break;
        case 'ArrowDown':
          event.preventDefault();
          stepBy(-1, mult);
          break;
        case 'PageUp':
          event.preventDefault();
          stepBy(1, 10);
          break;
        case 'PageDown':
          event.preventDefault();
          stepBy(-1, 10);
          break;
        case 'Home':
          if (min != null && !event.shiftKey) {
            event.preventDefault();
            setNum(min);
            setText(format(min));
          }
          break;
        case 'End':
          if (max != null && !event.shiftKey) {
            event.preventDefault();
            setNum(max);
            setText(format(max));
          }
          break;
        case 'Enter':
          commit(event.currentTarget.value);
          break;
      }
    };

    return (
      <div
        className={cx(
          'lynn-control lynn-numberfield',
          isInvalid && 'lynn-control-invalid',
          isDisabled && 'lynn-control-disabled',
          className
        )}
        style={style}
      >
        {!hideSteppers ? (
          <button
            type="button"
            tabIndex={-1}
            className="lynn-numberfield-step"
            aria-label="Decrease"
            disabled={isDisabled || readOnly || atMin}
            onClick={() => {
              stepBy(-1);
              inputRef.current?.focus();
            }}
          >
            <IconMinus size={14} />
          </button>
        ) : null}
        <input
          ref={mergeRefs(ref, inputRef)}
          id={inputId}
          name={name}
          type="text"
          role="spinbutton"
          inputMode="decimal"
          autoComplete="off"
          className="lynn-control-native lynn-numberfield-input"
          aria-valuenow={num ?? undefined}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-label={field ? undefined : ariaLabel}
          aria-describedby={field?.describedBy}
          aria-invalid={isInvalid || undefined}
          aria-required={field?.required || undefined}
          placeholder={placeholder}
          disabled={isDisabled}
          readOnly={readOnly}
          value={text}
          onFocus={() => (editing.current = true)}
          onChange={(event) => {
            if (/^-?\d*[.,]?\d*$/.test(event.target.value)) setText(event.target.value);
          }}
          onBlur={(event) => {
            editing.current = false;
            commit(event.target.value);
          }}
          onKeyDown={onKeyDown}
        />
        {unit != null ? <span className="lynn-numberfield-unit">{unit}</span> : null}
        {!hideSteppers ? (
          <button
            type="button"
            tabIndex={-1}
            className="lynn-numberfield-step"
            aria-label="Increase"
            disabled={isDisabled || readOnly || atMax}
            onClick={() => {
              stepBy(1);
              inputRef.current?.focus();
            }}
          >
            <IconPlus size={14} />
          </button>
        ) : null}
      </div>
    );
  }
);
