import type { CSSProperties } from 'react';
import type { IsoDate } from '../Calendar/dateUtils.js';
export interface DatePickerProps {
    /** Visible label above the field. Required: an unlabeled date field has no name. */
    label: string;
    /** Selected day as `YYYY-MM-DD`. Controlled when provided; `null` is empty. */
    value?: IsoDate | null;
    defaultValue?: IsoDate | null;
    onChange?: (value: IsoDate | null) => void;
    /** Earliest allowed day, `YYYY-MM-DD`. */
    min?: IsoDate;
    /** Latest allowed day, `YYYY-MM-DD`. */
    max?: IsoDate;
    /** Return true to block a day. */
    isDateDisabled?: (date: IsoDate) => boolean;
    /** BCP 47 tag controlling text order, month names and week start. */
    locale?: string;
    /** First day of the week, 0 = Sunday. Defaults to the locale's. */
    weekStart?: number;
    /** Helper text under the field. */
    help?: string;
    /** Error message. Its presence marks the field invalid. */
    error?: string;
    /** Mark the field invalid without a message, for composing into a group that shows its own. */
    invalid?: boolean;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    /** Form field name; the submitted value is `YYYY-MM-DD`. */
    name?: string;
    id?: string;
    className?: string;
    style?: CSSProperties;
}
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
export declare const DatePicker: import("react").ForwardRefExoticComponent<DatePickerProps & import("react").RefAttributes<HTMLInputElement>>;
