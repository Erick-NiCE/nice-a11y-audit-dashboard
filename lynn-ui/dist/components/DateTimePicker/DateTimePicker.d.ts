import type { CSSProperties } from 'react';
import type { IsoDate } from '../Calendar/dateUtils.js';
export interface DateTimePickerProps {
    /** Visible group label, for example "Starts at". */
    label: string;
    /**
     * Wall-clock date and time as `YYYY-MM-DDTHH:mm`, no zone. `null` until both
     * parts are set. Controlled when provided.
     */
    value?: string | null;
    defaultValue?: string | null;
    /** Called with the full value once both parts exist, or `null` when either is cleared. */
    onChange?: (value: string | null) => void;
    /** Earliest day, `YYYY-MM-DD`. */
    minDate?: IsoDate;
    /** Latest day, `YYYY-MM-DD`. */
    maxDate?: IsoDate;
    isDateDisabled?: (date: IsoDate) => boolean;
    /** Minutes between suggested times. */
    step?: number;
    hour12?: boolean;
    locale?: string;
    weekStart?: number;
    /**
     * IANA zone the wall clock is meant in (for example `America/New_York`).
     * Shown as a hint; convert with `zonedToInstant` before sending to a server.
     */
    timeZone?: string;
    help?: string;
    error?: string;
    disabled?: boolean;
    required?: boolean;
    className?: string;
    style?: CSSProperties;
}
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
export declare function DateTimePicker(props: DateTimePickerProps): import("react").JSX.Element;
