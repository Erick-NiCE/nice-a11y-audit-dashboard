import type { CSSProperties } from 'react';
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
export declare const Slider: import("react").ForwardRefExoticComponent<SliderProps & import("react").RefAttributes<HTMLInputElement>>;
