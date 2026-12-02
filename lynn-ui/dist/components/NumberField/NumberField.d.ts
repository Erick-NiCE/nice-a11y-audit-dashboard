import type { CSSProperties } from 'react';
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
export declare const NumberField: import("react").ForwardRefExoticComponent<NumberFieldProps & import("react").RefAttributes<HTMLInputElement>>;
