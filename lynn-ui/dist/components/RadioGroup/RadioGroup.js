import { jsx as _jsx } from "react/jsx-runtime";
import { useId } from 'react';
import { cx, useControllable, useField } from '../FormField/internal.js';
import { RadioGroupContext } from './context.js';
/**
 * A set of Radios where exactly one can be selected.
 *
 * Renders `role="radiogroup"`; the radios inside are native inputs that share
 * a `name`, so Tab enters the group once and the arrow keys move and select.
 *
 * Usage: `<FormField group label="Plan"><RadioGroup value={v} onChange={setV}>
 * <Radio value="free" label="Free" />...</RadioGroup></FormField>`. Preselect a
 * value: a radio group has no cleared state the user can get back to.
 *
 * Don't: don't hand children their own `checked`; the group owns it. Don't use
 * it for more than about six options, use `Select`.
 */
export function RadioGroup(props) {
    const { children, value, defaultValue = null, onChange, name, orientation = 'vertical', disabled, invalid, required, ariaLabel, className, style, } = props;
    const field = useField();
    const generatedName = useId();
    const [current, setCurrent] = useControllable(value, defaultValue, (next) => {
        if (next != null)
            onChange?.(next);
    });
    const ctx = {
        name: name ?? generatedName,
        value: current,
        select: (v) => setCurrent(v),
        disabled: disabled ?? field?.disabled ?? false,
        invalid: invalid ?? field?.invalid ?? false,
        required: required ?? field?.required ?? false,
    };
    return (_jsx(RadioGroupContext.Provider, { value: ctx, children: _jsx("div", { role: "radiogroup", className: cx('lynn-radio-group', `lynn-radio-group-${orientation}`, className), style: style, "aria-label": field ? undefined : ariaLabel, "aria-labelledby": field ? field.labelId : undefined, "aria-describedby": field?.describedBy, "aria-required": ctx.required || undefined, "aria-invalid": ctx.invalid || undefined, children: children }) }));
}
