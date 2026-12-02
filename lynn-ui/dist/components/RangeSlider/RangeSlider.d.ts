import type { CSSProperties } from 'react';
export interface RangeSliderProps {
    /** Controlled `[low, high]`. */
    value?: [number, number];
    defaultValue?: [number, number];
    /** Called with `[low, high]` while dragging or stepping. */
    onChange?: (value: [number, number]) => void;
    min?: number;
    max?: number;
    step?: number;
    /** Smallest allowed distance between the two thumbs. */
    minGap?: number;
    /** Show "low to high" at the right of the track. */
    showValue?: boolean;
    /** Format one end ("$20", "10:00"); feeds the shown text and `aria-valuetext`. */
    formatValue?: (value: number) => string;
    disabled?: boolean;
    /** Accessible name when there is no FormField label. */
    ariaLabel?: string;
    id?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A two-thumb range slider: two native `<input type="range">` stacked on one
 * track.
 *
 * Each thumb is a real slider with the browser's full keyboard model, named
 * "Minimum" and "Maximum" and wrapped in a `role="group"` carrying the field's
 * label. The thumbs cannot cross (`minGap` keeps them apart) and when both sit
 * at an end the one you can still move is on top, so neither gets stuck.
 *
 * Usage: `<FormField group label="Price"><RangeSlider value={r}
 * onChange={setR} min={0} max={500} step={10} showValue /></FormField>`.
 *
 * Don't: don't use it when only one end matters, that is `Slider`; and don't
 * pass a `value` whose low end exceeds its high end, the thumbs are clamped but
 * the numbers you pass in are not repaired.
 */
export declare function RangeSlider(props: RangeSliderProps): import("react").JSX.Element;
