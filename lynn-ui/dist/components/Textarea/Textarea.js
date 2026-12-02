import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef, useId, useLayoutEffect, useRef } from 'react';
import { cx, mergeRefs, useControllable, useField } from '../FormField/internal.js';
const LINE = 20;
/**
 * A multi-line text field.
 *
 * Usage: controlled with `value` and `onChange(text)`. `autosize` grows the box
 * as the user types (no scrollbar until `maxRows`). `counter` with `maxLength`
 * shows "n / max" and a polite live message when under 10% remains, so a
 * screen reader hears the limit approach without hearing every keystroke.
 *
 * Don't: don't set `maxLength` without `counter`, the browser silently drops the
 * extra characters and the user cannot tell why. Don't pass both `autosize` and
 * `resizable`, they fight over the height.
 */
export const Textarea = forwardRef(function Textarea(props, ref) {
    const { value, defaultValue = '', onChange, rows = 3, autosize = false, maxRows = 10, counter = false, invalid, resizable = false, disabled, maxLength, id, className, style, 'aria-describedby': ariaDescribedBy, ...rest } = props;
    const field = useField();
    const generated = useId();
    const inputId = id ?? field?.id ?? generated;
    const counterId = `${inputId}-counter`;
    const isDisabled = disabled ?? field?.disabled ?? false;
    const isInvalid = invalid ?? field?.invalid ?? false;
    const [text, setText] = useControllable(value, defaultValue, onChange);
    const area = useRef(null);
    useLayoutEffect(() => {
        const node = area.current;
        if (!autosize || !node)
            return;
        node.style.height = 'auto';
        const min = rows * LINE + 14;
        const max = maxRows * LINE + 14;
        node.style.height = `${Math.min(Math.max(node.scrollHeight, min), max)}px`;
        node.style.overflowY = node.scrollHeight > max ? 'auto' : 'hidden';
    }, [text, autosize, rows, maxRows]);
    const length = text.length;
    const nearLimit = maxLength != null && length >= maxLength * 0.9;
    const overLimit = maxLength != null && length >= maxLength;
    const describedBy = [ariaDescribedBy, field?.describedBy, counter ? counterId : null].filter(Boolean).join(' ') ||
        undefined;
    return (_jsxs("div", { className: cx('lynn-textarea', className), style: style, children: [_jsx("div", { className: cx('lynn-control lynn-textarea-box', isInvalid && 'lynn-control-invalid', isDisabled && 'lynn-control-disabled'), children: _jsx("textarea", { ...rest, ref: mergeRefs(ref, area), id: inputId, className: cx('lynn-control-native lynn-textarea-native', resizable && !autosize && 'lynn-textarea-resizable'), rows: rows, maxLength: maxLength, disabled: isDisabled, value: text, required: rest.required ?? field?.required, "aria-invalid": isInvalid || undefined, "aria-describedby": describedBy, onChange: (event) => setText(event.target.value) }) }), counter ? (_jsxs("div", { className: "lynn-textarea-footer", children: [_jsx("span", { id: counterId, className: cx('lynn-textarea-counter', nearLimit && 'lynn-textarea-counter-near'), children: maxLength != null ? `${length} / ${maxLength}` : `${length}` }), _jsx("span", { className: "lynn-visually-hidden", "aria-live": "polite", children: overLimit
                            ? 'Character limit reached'
                            : nearLimit && maxLength != null
                                ? `${maxLength - length} characters left`
                                : '' })] })) : null] }));
});
