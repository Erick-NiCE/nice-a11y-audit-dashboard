import { forwardRef, useCallback, useId, useImperativeHandle, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Calendar } from '../Calendar/Calendar.js';
import { localeDatePattern } from '../Calendar/dateUtils.js';
import type { IsoDate } from '../Calendar/dateUtils.js';
import { useControllable } from '../Calendar/useControllable.js';
import { CalendarIcon } from '../Calendar/icons.js';
import { DateInput } from './DateInput.js';
import type { DateProblem } from './DateInput.js';
import { useFieldPopover } from './fieldPopover.js';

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
export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker(props, ref) {
  const {
    label,
    value,
    defaultValue = null,
    onChange,
    min,
    max,
    isDateDisabled,
    locale,
    weekStart,
    help,
    error,
    invalid: invalidProp,
    placeholder,
    disabled,
    required,
    name,
    id,
    className,
    style,
  } = props;

  const uid = useId();
  const inputId = id ?? `${uid}-input`;
  const messageId = `${uid}-msg`;
  const dialogId = `${uid}-dialog`;

  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

  const [date, setDate] = useControllable<IsoDate | null>(value, defaultValue, onChange);
  const [problem, setProblem] = useState<DateProblem>(null);

  const focusInput = useCallback(() => inputRef.current?.focus(), []);
  const { open, setOpen, placement, popRef } = useFieldPopover(rootRef, focusInput);

  const message =
    error ??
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

  return (
    <div
      ref={rootRef}
      className={classes}
      style={style}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <label className="lynn-dtfield-label" htmlFor={inputId}>
        {label}
        {required ? <span className="lynn-dtfield-req" aria-hidden="true"> *</span> : null}
      </label>
      <div className="lynn-dtfield-box">
        <DateInput
          id={inputId}
          name={name}
          inputRef={inputRef}
          value={date}
          locale={locale}
          min={min}
          max={max}
          isDateDisabled={isDateDisabled}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          invalid={invalid}
          describedBy={message != null || help ? messageId : undefined}
          onProblem={setProblem}
          onCommit={(next) => {
            setProblem(null);
            setDate(next);
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' && event.altKey) {
              event.preventDefault();
              setOpen(true);
            }
          }}
        />
        <button
          type="button"
          className="lynn-dtfield-btn"
          aria-label={open ? 'Close calendar' : 'Choose date'}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? dialogId : undefined}
          disabled={disabled}
          onClick={() => setOpen(!open)}
        >
          <CalendarIcon size={16} />
        </button>
      </div>
      {message != null || help ? (
        <p
          className={message != null ? 'lynn-dtfield-msg lynn-dtfield-msg-error' : 'lynn-dtfield-msg'}
          id={messageId}
        >
          {message ?? help}
        </p>
      ) : null}
      {open ? (
        <div
          ref={popRef}
          id={dialogId}
          role="dialog"
          aria-label={`Choose ${label.toLowerCase()}`}
          className={`lynn-dtfield-pop lynn-dtfield-pop-${placement}`}
        >
          <Calendar
            value={date}
            onChange={(next) => {
              setProblem(null);
              setDate(next);
              setOpen(false);
              focusInput();
            }}
            min={min}
            max={max}
            isDateDisabled={isDateDisabled}
            locale={locale}
            weekStart={weekStart}
            autoFocus
            aria-label={label}
          />
        </div>
      ) : null}
    </div>
  );
});
