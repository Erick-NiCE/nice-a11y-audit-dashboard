import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef, useCallback, useId, useImperativeHandle, useRef, useState } from 'react';
import { Calendar } from '../Calendar/Calendar.js';
import { localeDatePattern } from '../Calendar/dateUtils.js';
import { useControllable } from '../Calendar/useControllable.js';
import { CalendarIcon } from '../Calendar/icons.js';
import { DateInput } from './DateInput.js';
import { useFieldPopover } from './fieldPopover.js';
/**
 * A date field: type a date or open a calendar popover.
 *
 * The text follows the locale's numeric order (`02/29/2024`, `29.02.2024`) and
 * commits on blur or Enter; the placeholder shows the expected shape. The value
 * is always `YYYY-MM-DD`, so it is safe across timezones. The calendar opens
 * from the icon button or with Alt+ArrowDown in the field, takes focus, and
 * Escape closes it and returns focus to the field.
 *
 * Usage: controlled with `value` and `onChange`, or uncontrolled with
 * `defaultValue`. `label` is required. Bound the range with `min` and `max`
 * and block specific days with `isDateDisabled`; typed text outside those
 * limits is rejected with a message. Pass `error` for your own validation
 * (a required field left empty); the picker reports its own format problems.
 *
 * Don't: don't pass a `Date` or localized string as `value`, only
 * `YYYY-MM-DD`. Don't pass `error=""` to mean valid, pass `undefined`. Use
 * `DateRangePicker` for two linked dates rather than two `DatePicker`s.
 */
export const DatePicker = forwardRef(function DatePicker(props, ref) {
    const { label, value, defaultValue = null, onChange, min, max, isDateDisabled, locale, weekStart, help, error, invalid: invalidProp, placeholder, disabled, required, name, id, className, style, } = props;
    const uid = useId();
    const inputId = id ?? `${uid}-input`;
    const messageId = `${uid}-msg`;
    const dialogId = `${uid}-dialog`;
    const rootRef = useRef(null);
    const inputRef = useRef(null);
    useImperativeHandle(ref, () => inputRef.current);
    const [date, setDate] = useControllable(value, defaultValue, onChange);
    const [problem, setProblem] = useState(null);
    const focusInput = useCallback(() => inputRef.current?.focus(), []);
    const { open, setOpen, placement, popRef } = useFieldPopover(rootRef, focusInput);
    const message = error ??
        (problem === 'format'
            ? `Use the format ${localeDatePattern(locale)}`
            : problem === 'unavailable'
                ? 'That date is not available'
                : undefined);
    const invalid = message != null || invalidProp === true;
    const classes = [
        'lynn-dtfield',
        invalid ? 'lynn-dtfield-invalid' : null,
        disabled ? 'lynn-dtfield-disabled' : null,
        open ? 'lynn-dtfield-open' : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');
    return (_jsxs("div", { ref: rootRef, className: classes, style: style, onBlur: (event) => {
            if (open && !event.currentTarget.contains(event.relatedTarget))
                setOpen(false);
        }, children: [_jsxs("label", { className: "lynn-dtfield-label", htmlFor: inputId, children: [label, required ? _jsx("span", { className: "lynn-dtfield-req", "aria-hidden": "true", children: " *" }) : null] }), _jsxs("div", { className: "lynn-dtfield-box", children: [_jsx(DateInput, { id: inputId, name: name, inputRef: inputRef, value: date, locale: locale, min: min, max: max, isDateDisabled: isDateDisabled, placeholder: placeholder, disabled: disabled, required: required, invalid: invalid, describedBy: message != null || help ? messageId : undefined, onProblem: setProblem, onCommit: (next) => {
                            setProblem(null);
                            setDate(next);
                        }, onKeyDown: (event) => {
                            if (event.key === 'ArrowDown' && event.altKey) {
                                event.preventDefault();
                                setOpen(true);
                            }
                        } }), _jsx("button", { type: "button", className: "lynn-dtfield-btn", "aria-label": open ? 'Close calendar' : 'Choose date', "aria-haspopup": "dialog", "aria-expanded": open, "aria-controls": open ? dialogId : undefined, disabled: disabled, onClick: () => setOpen(!open), children: _jsx(CalendarIcon, { size: 16 }) })] }), message != null || help ? (_jsx("p", { className: message != null ? 'lynn-dtfield-msg lynn-dtfield-msg-error' : 'lynn-dtfield-msg', id: messageId, children: message ?? help })) : null, open ? (_jsx("div", { ref: popRef, id: dialogId, role: "dialog", "aria-label": `Choose ${label.toLowerCase()}`, className: `lynn-dtfield-pop lynn-dtfield-pop-${placement}`, children: _jsx(Calendar, { value: date, onChange: (next) => {
                        setProblem(null);
                        setDate(next);
                        setOpen(false);
                        focusInput();
                    }, min: min, max: max, isDateDisabled: isDateDisabled, locale: locale, weekStart: weekStart, autoFocus: true, "aria-label": label }) })) : null] }));
});
