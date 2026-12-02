import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { addDays, addMonths, addYears, clampIso, compareIso, endOfWeek, formatDate, localeWeekStart, monthMatrix, parseIso, startOfMonth, startOfWeek, todayIso, weekdayNames, } from './dateUtils.js';
import { useControllable } from './useControllable.js';
import { ChevronLeftIcon, ChevronRightIcon, ChevronsLeftIcon, ChevronsRightIcon, } from './icons.js';
/**
 * A month grid for picking one day or a range of days.
 *
 * Dates are plain `YYYY-MM-DD` strings, never `Date` objects, so a value can
 * not slide a day across a timezone or DST change. Month and weekday names
 * come from `Intl`, and the first weekday follows the locale unless set.
 *
 * Keyboard (WAI-ARIA date grid): arrows move by day and week, Home and End
 * jump to the week's start and end, PageUp and PageDown change month, with
 * Shift they change year, Enter or Space selects. One cell is in the tab order
 * at a time (roving tabindex). The month title is a polite live region, so a
 * month change is announced.
 *
 * Usage: controlled with `value` and `onChange` (or `range` and
 * `onRangeChange` in range mode); omit them for uncontrolled with
 * `defaultValue`. Block days with `min`, `max` or `isDateDisabled`. Today, the
 * selected day and range ends each have a distinct shape, so none relies on
 * color alone. Reach for `DatePicker` or `DateRangePicker` when it should live
 * behind an input.
 *
 * Don't: don't pass a `Date` or a localized string as `value`, only
 * `YYYY-MM-DD`; anything else renders as no selection. Don't use `months={2}`
 * in single mode on narrow containers, it needs about 600px.
 */
export function Calendar(props) {
    const { mode = 'single', value, defaultValue = null, onChange, range, defaultRange, onRangeChange, min, max, isDateDisabled, locale, weekStart: weekStartProp, months = 1, yearNav = false, showToday = true, autoFocus = false, 'aria-label': ariaLabel, className, style, } = props;
    const id = useId();
    const rootRef = useRef(null);
    const weekStart = weekStartProp ?? localeWeekStart(locale);
    const [single, setSingle] = useControllable(value, defaultValue, onChange);
    const [rng, setRng] = useControllable(range, defaultRange ?? { start: null, end: null }, onRangeChange);
    const [hover, setHover] = useState(null);
    const selectedSingle = parseIso(single) ? single : null;
    const start = parseIso(rng.start) ? rng.start : null;
    const end = parseIso(rng.end) ? rng.end : null;
    const today = todayIso();
    const seed = clampIso((mode === 'single' ? selectedSingle : start) ?? today, min && parseIso(min) ? min : undefined, max && parseIso(max) ? max : undefined);
    const [focus, setFocus] = useState(seed);
    const [viewMonth, setViewMonth] = useState(startOfMonth(seed));
    const wantFocus = useRef(autoFocus);
    const blocked = (d) => (min != null && compareIso(d, min) < 0) ||
        (max != null && compareIso(d, max) > 0) ||
        (isDateDisabled ? isDateDisabled(d) : false);
    const shown = useMemo(() => Array.from({ length: months }, (_, i) => addMonths(viewMonth, i)), [viewMonth, months]);
    const inView = (d) => shown.some((m) => d.slice(0, 7) === m.slice(0, 7));
    const tabDate = inView(focus) ? focus : viewMonth;
    /** Move the roving focus to a day, bringing its month into view. */
    const moveTo = (d, takeFocus) => {
        const next = clampIso(d, min, max);
        wantFocus.current = takeFocus;
        setFocus(next);
        if (!inView(next)) {
            const first = shown[0];
            setViewMonth(compareIso(next, first) < 0 ? startOfMonth(next) : startOfMonth(addMonths(next, -(months - 1))));
        }
    };
    useEffect(() => {
        if (!wantFocus.current)
            return;
        wantFocus.current = false;
        rootRef.current?.querySelector(`[data-date="${tabDate}"]`)?.focus();
    });
    const pick = (d) => {
        if (blocked(d))
            return;
        setFocus(d);
        if (mode === 'single') {
            setSingle(d);
            return;
        }
        if (!start || (start && end)) {
            setRng({ start: d, end: null });
        }
        else if (compareIso(d, start) < 0) {
            setRng({ start: d, end: start });
        }
        else {
            setRng({ start, end: d });
        }
        setHover(null);
    };
    const onKeyDown = (event) => {
        const target = event.target.closest('[data-date]');
        if (!target)
            return;
        const current = target.dataset.date;
        let next = null;
        switch (event.key) {
            case 'ArrowLeft':
                next = addDays(current, -1);
                break;
            case 'ArrowRight':
                next = addDays(current, 1);
                break;
            case 'ArrowUp':
                next = addDays(current, -7);
                break;
            case 'ArrowDown':
                next = addDays(current, 7);
                break;
            case 'Home':
                next = startOfWeek(current, weekStart);
                break;
            case 'End':
                next = endOfWeek(current, weekStart);
                break;
            case 'PageUp':
                next = event.shiftKey ? addYears(current, -1) : addMonths(current, -1);
                break;
            case 'PageDown':
                next = event.shiftKey ? addYears(current, 1) : addMonths(current, 1);
                break;
            default:
                return;
        }
        event.preventDefault();
        moveTo(next, true);
        if (mode === 'range' && start && !end)
            setHover(clampIso(next, min, max));
    };
    const step = (months_) => {
        const nextView = addMonths(viewMonth, months_);
        setViewMonth(nextView);
        // Keep the roving stop inside what is visible without stealing focus.
        const candidate = addMonths(focus, months_);
        setFocus(clampIso(candidate, min, max));
    };
    const monthLabel = (m) => formatDate(m, locale, { month: 'long', year: 'numeric' });
    const names = weekdayNames(locale, weekStart, 'short');
    const longNames = weekdayNames(locale, weekStart, 'long');
    const rangeEnd = mode === 'range' ? (end ?? (start && hover && compareIso(hover, start) >= 0 ? hover : null)) : null;
    const previewing = mode === 'range' && start != null && end == null;
    const prevDisabled = min != null && compareIso(startOfMonth(addMonths(viewMonth, -1)), startOfMonth(min)) < 0;
    const lastShown = shown[shown.length - 1];
    const nextDisabled = max != null && compareIso(startOfMonth(addMonths(lastShown, 1)), startOfMonth(max)) > 0;
    const classes = ['lynn-calendar', months === 2 ? 'lynn-calendar-two' : null, className]
        .filter(Boolean)
        .join(' ');
    return (_jsxs("div", { ref: rootRef, className: classes, style: style, role: "group", "aria-label": ariaLabel ?? (mode === 'range' ? 'Date range calendar' : 'Calendar'), onKeyDown: onKeyDown, children: [_jsxs("div", { className: "lynn-calendar-nav", children: [_jsxs("div", { className: "lynn-calendar-nav-group", children: [yearNav ? (_jsx("button", { type: "button", className: "lynn-calendar-navbtn", "aria-label": "Previous year", onClick: () => step(-12), children: _jsx(ChevronsLeftIcon, { size: 16 }) })) : null, _jsx("button", { type: "button", className: "lynn-calendar-navbtn", "aria-label": "Previous month", disabled: prevDisabled, onClick: () => step(-1), children: _jsx(ChevronLeftIcon, { size: 16 }) })] }), _jsxs("div", { className: "lynn-calendar-nav-group", children: [_jsx("button", { type: "button", className: "lynn-calendar-navbtn", "aria-label": "Next month", disabled: nextDisabled, onClick: () => step(1), children: _jsx(ChevronRightIcon, { size: 16 }) }), yearNav ? (_jsx("button", { type: "button", className: "lynn-calendar-navbtn", "aria-label": "Next year", onClick: () => step(12), children: _jsx(ChevronsRightIcon, { size: 16 }) })) : null] })] }), _jsx("div", { className: "lynn-calendar-months", children: shown.map((m, mi) => {
                    const ymd = parseIso(m);
                    const rows = monthMatrix(ymd.y, ymd.m, weekStart);
                    const titleId = `${id}-t${mi}`;
                    return (_jsxs("div", { className: "lynn-calendar-month", children: [_jsx("div", { className: "lynn-calendar-title", id: titleId, "aria-live": "polite", "aria-atomic": "true", children: monthLabel(m) }), _jsxs("table", { className: "lynn-calendar-grid", role: "grid", "aria-labelledby": titleId, children: [_jsx("thead", { children: _jsx("tr", { children: names.map((n, i) => (_jsx("th", { scope: "col", abbr: longNames[i], className: "lynn-calendar-weekday", children: n }, i))) }) }), _jsx("tbody", { children: rows.map((row, ri) => (_jsx("tr", { children: row.map((d) => {
                                                if (d.slice(0, 7) !== m.slice(0, 7)) {
                                                    return _jsx("td", { className: "lynn-calendar-cell lynn-calendar-cell-empty", "aria-hidden": "true" }, d);
                                                }
                                                const isBlocked = blocked(d);
                                                const isSingle = mode === 'single' && d === selectedSingle;
                                                const isStart = mode === 'range' && d === start;
                                                const isEnd = mode === 'range' && rangeEnd != null && d === rangeEnd && !!end;
                                                const inRange = mode === 'range' &&
                                                    start != null &&
                                                    rangeEnd != null &&
                                                    compareIso(d, start) > 0 &&
                                                    compareIso(d, rangeEnd) < 0;
                                                const isPreviewEnd = previewing && rangeEnd != null && d === rangeEnd && d !== start;
                                                const selected = isSingle || isStart || isEnd;
                                                const cls = [
                                                    'lynn-calendar-day',
                                                    selected ? 'lynn-calendar-day-selected' : null,
                                                    isStart ? 'lynn-calendar-day-start' : null,
                                                    isEnd ? 'lynn-calendar-day-end' : null,
                                                    isPreviewEnd ? 'lynn-calendar-day-preview-end' : null,
                                                    inRange ? 'lynn-calendar-day-inrange' : null,
                                                    d === today ? 'lynn-calendar-day-today' : null,
                                                    isBlocked ? 'lynn-calendar-day-disabled' : null,
                                                ]
                                                    .filter(Boolean)
                                                    .join(' ');
                                                const tdCls = [
                                                    'lynn-calendar-cell',
                                                    (inRange || isStart || isEnd || isPreviewEnd) && start && rangeEnd && start !== rangeEnd
                                                        ? 'lynn-calendar-cell-band'
                                                        : null,
                                                    isStart && rangeEnd && start !== rangeEnd ? 'lynn-calendar-cell-band-start' : null,
                                                    (isEnd || isPreviewEnd) ? 'lynn-calendar-cell-band-end' : null,
                                                ]
                                                    .filter(Boolean)
                                                    .join(' ');
                                                return (_jsx("td", { role: "gridcell", className: tdCls, "aria-selected": selected || inRange, children: _jsx("button", { type: "button", className: cls, "data-date": d, tabIndex: d === tabDate ? 0 : -1, "aria-disabled": isBlocked || undefined, "aria-current": d === today ? 'date' : undefined, "aria-label": formatDate(d, locale, { dateStyle: 'full' }), onClick: () => pick(d), onMouseEnter: () => previewing && setHover(d), onFocus: () => {
                                                            if (d !== focus)
                                                                setFocus(d);
                                                        }, children: ymd && Number(d.slice(8)) }) }, d));
                                            }) }, ri))) })] })] }, m));
                }) }), showToday ? (_jsx("div", { className: "lynn-calendar-foot", children: _jsx("button", { type: "button", className: "lynn-calendar-today", disabled: blocked(today), onClick: () => {
                        moveTo(today, true);
                        if (mode === 'single')
                            pick(today);
                    }, children: "Today" }) })) : null] }));
}
