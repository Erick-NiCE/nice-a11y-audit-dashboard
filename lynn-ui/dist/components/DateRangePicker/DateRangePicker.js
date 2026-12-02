import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useId, useRef, useState } from 'react';
import { Calendar } from '../Calendar/Calendar.js';
import { compareIso, localeDatePattern } from '../Calendar/dateUtils.js';
import { useControllable } from '../Calendar/useControllable.js';
import { CalendarIcon } from '../Calendar/icons.js';
import { DateInput } from '../DatePicker/DateInput.js';
import { useFieldPopover } from '../DatePicker/fieldPopover.js';
/**
 * Two linked date fields and a range calendar.
 *
 * Type each end, or open the calendar: the first click sets the start, the
 * second sets the end (earlier-than-start flips them), and the span between
 * previews as you hover or arrow. The popover closes when both ends are set.
 * Both ends are `YYYY-MM-DD`, so nothing shifts across timezones.
 *
 * Usage: controlled with `value` and `onChange`, or uncontrolled with
 * `defaultValue`. Treat `end: null` as "still choosing". `presets` renders
 * shortcut buttons. Typing an end before the start is rejected with a message
 * rather than silently swapped.
 *
 * Don't: don't treat a range with `end: null` as complete before validating.
 * Don't pass `Date` objects. Don't use it for a single day, use `DatePicker`.
 */
export function DateRangePicker(props) {
    const { label, value, defaultValue, onChange, min, max, isDateDisabled, locale, weekStart, months = 2, presets, help, error, disabled, required, id, className, style, } = props;
    const uid = useId();
    const groupId = id ?? `${uid}-group`;
    const messageId = `${uid}-msg`;
    const dialogId = `${uid}-dialog`;
    const rootRef = useRef(null);
    const startRef = useRef(null);
    const [range, setRange] = useControllable(value, defaultValue ?? { start: null, end: null }, onChange);
    const [startProblem, setStartProblem] = useState(null);
    const [endProblem, setEndProblem] = useState(null);
    const focusStart = useCallback(() => startRef.current?.focus(), []);
    const { open, setOpen, placement, popRef } = useFieldPopover(rootRef, focusStart);
    const pattern = localeDatePattern(locale);
    const problemText = (p) => p === 'format'
        ? `Use the format ${pattern}`
        : p === 'unavailable'
            ? 'That date is not available'
            : p === 'order'
                ? 'End date must be on or after the start date'
                : undefined;
    const message = error ?? problemText(startProblem) ?? problemText(endProblem);
    const invalid = message != null;
    const classes = [
        'lynn-dtfield',
        'lynn-daterange',
        invalid ? 'lynn-dtfield-invalid' : null,
        disabled ? 'lynn-dtfield-disabled' : null,
        open ? 'lynn-dtfield-open' : null,
        className,
    ]
        .filter(Boolean)
        .join(' ');
    const describedBy = message != null || help ? messageId : undefined;
    const common = { locale, min, max, isDateDisabled, disabled, invalid, describedBy };
    return (_jsxs("div", { ref: rootRef, className: classes, style: style, role: "group", "aria-labelledby": `${groupId}-label`, onBlur: (event) => {
            if (open && !event.currentTarget.contains(event.relatedTarget))
                setOpen(false);
        }, children: [_jsxs("span", { className: "lynn-dtfield-label", id: `${groupId}-label`, children: [label, required ? _jsx("span", { className: "lynn-dtfield-req", "aria-hidden": "true", children: " *" }) : null] }), _jsxs("div", { className: "lynn-dtfield-box", children: [_jsx(DateInput, { ...common, inputRef: startRef, "aria-label": `${label}, start date`, required: required, value: range.start, onProblem: setStartProblem, onCommit: (next) => {
                            setStartProblem(null);
                            if (next && range.end && compareIso(next, range.end) > 0) {
                                setRange({ start: next, end: null });
                            }
                            else {
                                setRange({ start: next, end: range.end });
                            }
                        }, onKeyDown: (event) => {
                            if (event.key === 'ArrowDown' && event.altKey) {
                                event.preventDefault();
                                setOpen(true);
                            }
                        } }), _jsx("span", { className: "lynn-daterange-sep", "aria-hidden": "true", children: "to" }), _jsx(DateInput, { ...common, "aria-label": `${label}, end date`, required: required, value: range.end, onProblem: setEndProblem, onCommit: (next) => {
                            if (next && range.start && compareIso(next, range.start) < 0) {
                                setEndProblem('order');
                                return;
                            }
                            setEndProblem(null);
                            setRange({ start: range.start, end: next });
                        }, onKeyDown: (event) => {
                            if (event.key === 'ArrowDown' && event.altKey) {
                                event.preventDefault();
                                setOpen(true);
                            }
                        } }), _jsx("button", { type: "button", className: "lynn-dtfield-btn", "aria-label": open ? 'Close calendar' : 'Choose date range', "aria-haspopup": "dialog", "aria-expanded": open, "aria-controls": open ? dialogId : undefined, disabled: disabled, onClick: () => setOpen(!open), children: _jsx(CalendarIcon, { size: 16 }) })] }), message != null || help ? (_jsx("p", { className: message != null ? 'lynn-dtfield-msg lynn-dtfield-msg-error' : 'lynn-dtfield-msg', id: messageId, children: message ?? help })) : null, open ? (_jsxs("div", { ref: popRef, id: dialogId, role: "dialog", "aria-label": `Choose ${label.toLowerCase()}`, className: `lynn-dtfield-pop lynn-dtfield-pop-${placement} lynn-daterange-pop`, children: [presets && presets.length ? (_jsx("div", { className: "lynn-daterange-presets", role: "group", "aria-label": "Quick ranges", children: presets.map((preset) => (_jsx("button", { type: "button", className: "lynn-daterange-preset", onClick: () => {
                                setStartProblem(null);
                                setEndProblem(null);
                                setRange({ start: preset.range.start, end: preset.range.end });
                                setOpen(false);
                                focusStart();
                            }, children: preset.label }, preset.label))) })) : null, _jsx(Calendar, { mode: "range", range: range, onRangeChange: (next) => {
                            setStartProblem(null);
                            setEndProblem(null);
                            setRange(next);
                            if (next.start && next.end) {
                                setOpen(false);
                                focusStart();
                            }
                        }, months: months, min: min, max: max, isDateDisabled: isDateDisabled, locale: locale, weekStart: weekStart, autoFocus: true, "aria-label": label })] })) : null] }));
}
