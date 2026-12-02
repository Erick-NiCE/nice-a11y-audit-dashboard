import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useMemo, useState } from 'react';
import { DatePicker } from '../DatePicker/DatePicker.js';
import { TimePicker } from '../TimePicker/TimePicker.js';
import { joinDateTime, splitDateTime } from '../Calendar/dateUtils.js';
import { useControllable } from '../Calendar/useControllable.js';
/**
 * A date and a time, picked together. Composes `DatePicker` and `TimePicker`
 * (Lyra has no date-time picker), so each part keeps its own keyboard model,
 * parsing and validation.
 *
 * The value is a zone-less wall clock, `YYYY-MM-DDTHH:mm`. That avoids the
 * classic bug where a `Date` created in one zone prints a different day in
 * another. Pass `timeZone` to show which zone is meant.
 *
 * Usage: controlled with `value` and `onChange`, or uncontrolled with
 * `defaultValue`. `onChange` fires with `null` while either half is empty, so
 * a half-finished entry is never reported as a time. Keep the halves' limits
 * with `minDate`, `maxDate` and `step`.
 *
 * Don't: don't `new Date(value)` the result and assume the zone, that parses
 * in the browser's zone; use `zonedToInstant(value, timeZone)` instead. Don't
 * use it for an all-day date, use `DatePicker`. Lynn-designed, not yet
 * validated against product designs.
 */
export function DateTimePicker(props) {
    const { label, value, defaultValue = null, onChange, minDate, maxDate, isDateDisabled, step, hour12, locale, weekStart, timeZone, help, error, disabled, required, className, style, } = props;
    const uid = useId();
    // The two halves are held separately so a half-entered value is not lost.
    const [full, setFull] = useControllable(value, defaultValue, onChange);
    const parts = useMemo(() => splitDateTime(full), [full]);
    // Uncontrolled half-state: if only one part is chosen, `full` is null, so
    // remember it locally by keying on what the pickers report.
    const [draft, setDraft] = useState(undefined);
    const date = parts.date ?? draft?.date ?? null;
    const time = parts.time ?? draft?.time ?? null;
    const update = (nextDate, nextTime) => {
        setDraft({ date: nextDate, time: nextTime });
        setFull(joinDateTime(nextDate, nextTime));
    };
    const zoneLabel = useMemo(() => {
        if (!timeZone)
            return null;
        try {
            const abbr = new Intl.DateTimeFormat(locale, { timeZone, timeZoneName: 'short' })
                .formatToParts(new Date())
                .find((p) => p.type === 'timeZoneName')?.value;
            return abbr ? `${timeZone} (${abbr})` : timeZone;
        }
        catch {
            return timeZone;
        }
    }, [timeZone, locale]);
    const hint = help ?? (zoneLabel ? `Time zone: ${zoneLabel}` : undefined);
    return (_jsxs("div", { className: ['lynn-datetimepicker', className].filter(Boolean).join(' '), style: style, role: "group", "aria-labelledby": `${uid}-label`, children: [_jsxs("span", { className: "lynn-dtfield-label", id: `${uid}-label`, children: [label, required ? _jsx("span", { className: "lynn-dtfield-req", "aria-hidden": "true", children: " *" }) : null] }), _jsxs("div", { className: "lynn-datetimepicker-row", children: [_jsx(DatePicker, { label: "Date", value: date, onChange: (next) => update(next, time), min: minDate, max: maxDate, isDateDisabled: isDateDisabled, locale: locale, weekStart: weekStart, disabled: disabled, required: required, invalid: error != null, className: "lynn-datetimepicker-date" }), _jsx(TimePicker, { label: "Time", value: time, onChange: (next) => update(date, next), step: step, hour12: hour12, locale: locale, disabled: disabled, required: required, invalid: error != null, className: "lynn-datetimepicker-time" })] }), error != null || hint ? (_jsx("p", { className: error != null ? 'lynn-dtfield-msg lynn-dtfield-msg-error' : 'lynn-dtfield-msg', role: error != null ? 'alert' : undefined, children: error ?? hint })) : null] }));
}
