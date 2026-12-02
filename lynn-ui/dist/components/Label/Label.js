import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from '../FormField/internal.js';
/**
 * The text label for a form control.
 *
 * Usage: pair it with a control through `htmlFor`, or let `FormField` do the
 * pairing. Set `required` or `optional`, not both. Use `as="span"` with an `id`
 * for the visible name of a group (CheckboxGroup, RadioGroup) and point the
 * group's `aria-labelledby` at it.
 *
 * Don't: don't use it as a stand-in for a heading, and don't rely on the
 * asterisk alone to say a field is required: it is hidden from assistive
 * technology on purpose, the visually hidden "(required)" carries the meaning.
 */
export function Label(props) {
    const { children, htmlFor, required = false, optional = false, as = 'label', disabled = false, className, style, ...rest } = props;
    const classes = cx('lynn-label', disabled && 'lynn-label-disabled', className);
    const inner = (_jsxs(_Fragment, { children: [_jsx("span", { className: "lynn-label-text", children: children }), required ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "lynn-label-asterisk", "aria-hidden": "true", children: "*" }), _jsx("span", { className: "lynn-visually-hidden", children: " (required)" })] })) : null, optional && !required ? _jsx("span", { className: "lynn-label-optional", children: "(optional)" }) : null] }));
    if (as === 'span') {
        return (_jsx("span", { className: classes, style: style, id: rest.id, children: inner }));
    }
    return (_jsx("label", { className: classes, style: style, htmlFor: htmlFor, ...rest, children: inner }));
}
