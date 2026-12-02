import type { CSSProperties } from 'react';
import type { IsoDate } from './dateUtils.js';
export interface DateRange {
    start: IsoDate | null;
    end: IsoDate | null;
}
export interface CalendarProps {
    /** `single` picks one day, `range` picks a start and an end. */
    mode?: 'single' | 'range';
    /** Selected day as `YYYY-MM-DD` (single mode). Controlled when provided; `null` is "none". */
    value?: IsoDate | null;
    defaultValue?: IsoDate | null;
    onChange?: (value: IsoDate | null) => void;
    /** Selected range (range mode). Controlled when provided. */
    range?: DateRange;
    defaultRange?: DateRange;
    onRangeChange?: (range: DateRange) => void;
    /** Earliest selectable day, `YYYY-MM-DD`. */
    min?: IsoDate;
    /** Latest selectable day, `YYYY-MM-DD`. */
    max?: IsoDate;
    /** Return true to block a day (holidays, weekends, booked slots). */
    isDateDisabled?: (date: IsoDate) => boolean;
    /** BCP 47 tag for month, weekday and label names. Defaults to the browser's. */
    locale?: string;
    /** First day of the week, 0 = Sunday ... 6 = Saturday. Defaults to the locale's. */
    weekStart?: number;
    /** Months shown side by side. */
    months?: 1 | 2;
    /** Show year-jump buttons beside the month buttons. */
    yearNav?: boolean;
    /** Show the "Today" shortcut under the grid. */
    showToday?: boolean;
    /** Move focus into the grid on mount (used when it opens inside a popover). */
    autoFocus?: boolean;
    /** Accessible name for the grid group. */
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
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
export declare function Calendar(props: CalendarProps): import("react").JSX.Element;
