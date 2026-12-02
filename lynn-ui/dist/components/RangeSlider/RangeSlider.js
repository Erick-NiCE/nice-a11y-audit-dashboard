import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
import { cx, useControllable, useField } from '../FormField/internal.js';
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
export function RangeSlider(props) {
    const { value, defaultValue, onChange, min = 0, max = 100, step = 1, minGap = 0, showValue = false, formatValue, disabled, ariaLabel, id, className, style, } = props;
    const field = useField();
    const generated = useId();
    const baseId = id ?? field?.id ?? generated;
    const isDisabled = disabled ?? field?.disabled ?? false;
    const [range, setRange] = useControllable(value, defaultValue ?? [min, max], onChange);
    const [lo, hi] = range;
    const span = max - min || 1;
    const pctLo = ((lo - min) / span) * 100;
    const pctHi = ((hi - min) / span) * 100;
    const fmt = (n) => (formatValue ? formatValue(n) : String(n));
    const gap = Math.max(minGap, 0);
    return (_jsxs("div", { role: "group", "aria-label": field ? undefined : ariaLabel, "aria-labelledby": field ? field.labelId : undefined, "aria-describedby": field?.describedBy, className: cx('lynn-rangeslider', isDisabled && 'lynn-slider-disabled', className), style: style, children: [_jsxs("div", { className: "lynn-rangeslider-track", children: [_jsx("span", { className: "lynn-rangeslider-rail", "aria-hidden": "true" }), _jsx("span", { className: "lynn-rangeslider-fill", "aria-hidden": "true", style: { left: `${pctLo}%`, right: `${100 - pctHi}%` } }), _jsx("input", { id: `${baseId}-min`, type: "range", className: cx('lynn-rangeslider-input', hi - lo <= gap && lo >= (min + max) / 2 && 'lynn-rangeslider-input-top'), min: min, max: max, step: step, value: lo, disabled: isDisabled, "aria-label": "Minimum", "aria-valuetext": formatValue ? fmt(lo) : undefined, onChange: (event) => {
                            const next = Math.min(Number(event.target.value), hi - gap);
                            setRange([Math.max(next, min), hi]);
                        } }), _jsx("input", { id: `${baseId}-max`, type: "range", className: "lynn-rangeslider-input", min: min, max: max, step: step, value: hi, disabled: isDisabled, "aria-label": "Maximum", "aria-valuetext": formatValue ? fmt(hi) : undefined, onChange: (event) => {
                            const next = Math.max(Number(event.target.value), lo + gap);
                            setRange([lo, Math.min(next, max)]);
                        } })] }), showValue ? (_jsxs("output", { className: "lynn-slider-value lynn-rangeslider-value", children: [fmt(lo), " to ", fmt(hi)] })) : null] }));
}
