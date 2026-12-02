import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef, useId } from 'react';
import { cx } from '../FormField/internal.js';
import { useRadioGroup } from '../RadioGroup/context.js';
/**
 * A real `<input type="radio">`, restyled.
 *
 * Radios that share a `name` get the browser's own arrow-key roving and a single
 * tab stop for free, which is why this is a native input and not a div with
 * `role="radio"`.
 *
 * Usage: use it inside a `RadioGroup`, which supplies `name`, the selected value
 * and the arrow-key behavior. Standalone (a custom layout) it needs `name`,
 * `checked` and `onChange` from you.
 *
 * Don't: don't use a Radio for a choice that can also be "none of these" without
 * an explicit "None" option, since a radio group cannot be cleared by the user.
 */
export const Radio = forwardRef(function Radio(props, ref) {
    const { value, label, description, checked, onChange, disabled, id, className, style, name, 'aria-describedby': ariaDescribedBy, ...rest } = props;
    const group = useRadioGroup();
    const generated = useId();
    const inputId = id ?? generated;
    const descId = `${inputId}-desc`;
    const isDisabled = disabled ?? group?.disabled ?? false;
    const isChecked = group ? group.value === value : checked;
    const describedBy = [ariaDescribedBy, description != null ? descId : null].filter(Boolean).join(' ') || undefined;
    return (_jsxs("label", { className: cx('lynn-radio', isDisabled && 'lynn-radio-disabled', group?.invalid && 'lynn-radio-invalid', className), style: style, htmlFor: inputId, children: [_jsx("input", { ...rest, ref: ref, id: inputId, className: "lynn-radio-input", type: "radio", name: group ? group.name : name, value: value, disabled: isDisabled, required: group?.required, checked: isChecked, "aria-describedby": describedBy, onChange: () => {
                    group?.select(value);
                    onChange?.(value);
                } }), _jsx("span", { className: "lynn-radio-dot", "aria-hidden": "true" }), label != null || description != null ? (_jsxs("span", { className: "lynn-radio-text", children: [label != null ? _jsx("span", { className: "lynn-radio-label", children: label }) : null, description != null ? (_jsx("span", { className: "lynn-radio-desc", id: descId, children: description })) : null] })) : null] }));
});
