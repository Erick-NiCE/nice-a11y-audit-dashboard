import type { CSSProperties } from 'react';
export interface TimePickerProps {
    /** Visible label above the field. */
    label: string;
    /** Time as 24-hour `HH:mm`, whatever the display format. Controlled when provided. */
    value?: string | null;
    defaultValue?: string | null;
    onChange?: (value: string | null) => void;
    /** Minutes between suggested times in the list. */
    step?: number;
    /** Earliest allowed time, `HH:mm`. */
    min?: string;
    /** Latest allowed time, `HH:mm`. */
    max?: string;
    /** Force a 12-hour (true) or 24-hour (false) display. Defaults to the locale's. */
    hour12?: boolean;
    locale?: string;
    help?: string;
    error?: string;
    /** Mark the field invalid without a message, for composing into a group that shows its own. */
    invalid?: boolean;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    id?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A time field with a list of suggested times.
 *
 * It is an ARIA combobox: the text input keeps focus, ArrowDown opens the list
 * and moves through it, Enter picks, Escape closes. Typing is forgiving
 * (`9`, `930`, `9:30 pm`, `21:05`) and commits on blur or Enter. The value is
 * always 24-hour `HH:mm`; `hour12` and `locale` only change how it reads.
 *
 * Usage: controlled with `value` and `onChange`, or uncontrolled with
 * `defaultValue`. `step` sets the list spacing (15, 30, 60); `min` and `max`
 * bound both the list and typed text, so business hours are two props. A
 * time that is not on the list is still valid if it is within bounds.
 *
 * Don't: don't pass a localized string like `"9:30 PM"` as `value`, only
 * `HH:mm`. Don't set `step` below 5 for a long window, the list becomes
 * hundreds of rows. It carries no timezone, use `DateTimePicker` with a
 * `timeZone` if the zone matters.
 */
export declare const TimePicker: import("react").ForwardRefExoticComponent<TimePickerProps & import("react").RefAttributes<HTMLInputElement>>;
