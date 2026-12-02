import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
import { Label } from '../Label/Label.js';
import { FieldContext, cx, IconAlertCircle } from './internal.js';
/**
 * Label, control, help text and error message as one unit, with the ids wired.
 *
 * Every Lynn input in this group reads the wiring from context, so
 * `<FormField label="Email"><Select .../></FormField>` needs no `id`,
 * `aria-describedby` or `aria-invalid` plumbing. The error line carries an
 * icon as well as coral text, so it never relies on color alone, and sits in a
 * polite live region so a message that appears is announced.
 *
 * Usage: wrap one control per FormField. Pass `group` for a control that is a
 * set (radios, checkboxes, chips). For a plain native `<input>` or a third
 * party control, pass a function child and spread the ids yourself.
 *
 * Don't: don't nest a FormField in another, and don't also give the inner
 * control its own `error` or label: the FormField owns both. Don't pass
 * `error=""` to mean valid; pass `undefined`.
 */
export function FormField(props) {
    const { label, children, help, error, required = false, optional = false, disabled = false, group = false, id, className, style, } = props;
    const generated = useId();
    const baseId = id ?? generated;
    const labelId = `${baseId}-label`;
    const helpId = `${baseId}-help`;
    const errorId = `${baseId}-error`;
    const hasError = error != null && error !== false;
    const describedBy = [help != null ? helpId : null, hasError ? errorId : null].filter(Boolean).join(' ') ||
        undefined;
    const field = {
        id: baseId,
        labelId,
        describedBy,
        invalid: hasError,
        required,
        disabled,
    };
    return (_jsx(FieldContext.Provider, { value: field, children: _jsxs("div", { className: cx('lynn-formfield', hasError && 'lynn-formfield-invalid', className), style: style, children: [group ? (_jsx(Label, { as: "span", id: labelId, required: required, optional: optional, disabled: disabled, children: label })) : (_jsx(Label, { htmlFor: baseId, required: required, optional: optional, disabled: disabled, children: label })), _jsx("div", { className: "lynn-formfield-control", children: typeof children === 'function' ? children(field) : children }), help != null ? (_jsx("p", { className: "lynn-formfield-help", id: helpId, children: help })) : null, _jsx("div", { "aria-live": "polite", className: "lynn-formfield-live", children: hasError ? (_jsxs("p", { className: "lynn-formfield-error", id: errorId, children: [_jsx(IconAlertCircle, { size: 14, className: "lynn-formfield-error-icon" }), _jsx("span", { children: error })] })) : null })] }) }));
}
