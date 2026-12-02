import { forwardRef, useId } from 'react';
import type { CSSProperties } from 'react';
import { cx, useControllable, useField } from '../FormField/internal.js';

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  /** Called with the new number while dragging or stepping. */
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Show the current value at the right of the track. */
  showValue?: boolean;
  /** Format the shown value and the spoken `aria-valuetext` ("40%", "3 of 10"). */
  formatValue?: (value: number) => string;
  disabled?: boolean;
  /** Accessible name when there is no FormField label. */
  ariaLabel?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * A single-value slider on a native `<input type="range">`.
 *
 * The browser supplies the whole keyboard model (arrows, PageUp and PageDown,
 * Home and End), touch dragging and the `slider` role; Lynn only draws the
 * track, the filled part and the thumb. The fill is a CSS gradient driven by
 * one custom property, so it never lags the thumb.
 *
 * Usage: `<FormField label="Volume"><Slider value={v} onChange={setV}
 * showValue formatValue={(n) => `${n}%`} /></FormField>`. Give `formatValue`
 * whenever the bare number is not the whole meaning, it also feeds
 * `aria-valuetext`.
 *
 * Don't: don't use a slider for a value people need to type exactly (use
 * `NumberField`), and don't use it for fewer than about four discrete choices
 * (use `ToggleGroup` or `RadioGroup`).
 */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(props, ref) {
  const {
    value,
    defaultValue,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    showValue = false,
    formatValue,
    disabled,
    ariaLabel,
    id,
    className,
    style,
  } = props;

  const field = useField();
  const generated = useId();
  const inputId = id ?? field?.id ?? generated;
  const isDisabled = disabled ?? field?.disabled ?? false;
  const [current, setCurrent] = useControllable<number>(value, defaultValue ?? min, onChange);

  const span = max - min || 1;
  const pct = ((Math.min(Math.max(current, min), max) - min) / span) * 100;
  const text = formatValue ? formatValue(current) : String(current);

  return (
    <div
      className={cx('lynn-slider', isDisabled && 'lynn-slider-disabled', className)}
      style={{ ...style, ['--lynn-slider-pct' as string]: `${pct}%` }}
    >
      <input
        ref={ref}
        id={inputId}
        type="range"
        className="lynn-slider-input"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={isDisabled}
        aria-label={field ? undefined : ariaLabel}
        aria-describedby={field?.describedBy}
        aria-invalid={field?.invalid || undefined}
        aria-valuetext={formatValue ? text : undefined}
        onChange={(event) => setCurrent(Number(event.target.value))}
      />
      {showValue ? <output className="lynn-slider-value" htmlFor={inputId}>{text}</output> : null}
    </div>
  );
});
