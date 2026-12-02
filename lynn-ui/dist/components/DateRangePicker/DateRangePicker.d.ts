import type { CSSProperties } from 'react';
import type { DateRange } from '../Calendar/Calendar.js';
import type { IsoDate } from '../Calendar/dateUtils.js';
export interface DateRangePreset {
    label: string;
    range: {
        start: IsoDate;
        end: IsoDate;
    };
}
export interface DateRangePickerProps {
    /** Visible group label, for example "Reporting period". */
    label: string;
    /** Selected range, `YYYY-MM-DD` ends. Controlled when provided. */
    value?: DateRange;
    defaultValue?: DateRange;
    /** Called on every change. While only the start is picked, `end` is `null`. */
    onChange?: (value: DateRange) => void;
    min?: IsoDate;
    max?: IsoDate;
    isDateDisabled?: (date: IsoDate) => boolean;
    locale?: string;
    weekStart?: number;
    /** Months shown in the popover. Two suits desktop; use 1 on narrow screens. */
    months?: 1 | 2;
    /** Quick ranges shown above the calendar ("Last 7 days"). Compute them from today in your app. */
    presets?: DateRangePreset[];
    help?: string;
    error?: string;
    disabled?: boolean;
    required?: boolean;
    id?: string;
    className?: string;
    style?: CSSProperties;
}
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
export declare function DateRangePicker(props: DateRangePickerProps): import("react").JSX.Element;
