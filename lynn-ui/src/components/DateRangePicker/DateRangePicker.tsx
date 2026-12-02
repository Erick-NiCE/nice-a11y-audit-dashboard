import { useCallback, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Calendar } from '../Calendar/Calendar.js';
import type { DateRange } from '../Calendar/Calendar.js';
import { compareIso, localeDatePattern } from '../Calendar/dateUtils.js';
import type { IsoDate } from '../Calendar/dateUtils.js';
import { useControllable } from '../Calendar/useControllable.js';
import { CalendarIcon } from '../Calendar/icons.js';
import { DateInput } from '../DatePicker/DateInput.js';
import type { DateProblem } from '../DatePicker/DateInput.js';
import { useFieldPopover } from '../DatePicker/fieldPopover.js';

export interface DateRangePreset {
  label: string;
  range: { start: IsoDate; end: IsoDate };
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
export function DateRangePicker(props: DateRangePickerProps) {
  const {
    label,
    value,
    defaultValue,
    onChange,
    min,
    max,
    isDateDisabled,
    locale,
    weekStart,
    months = 2,
    presets,
    help,
    error,
    disabled,
    required,
    id,
    className,
    style,
  } = props;

  const uid = useId();
  const groupId = id ?? `${uid}-group`;
  const messageId = `${uid}-msg`;
  const dialogId = `${uid}-dialog`;
  const rootRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLInputElement>(null);

  const [range, setRange] = useControllable<DateRange>(value, defaultValue ?? { start: null, end: null }, onChange);
  const [startProblem, setStartProblem] = useState<DateProblem>(null);
  const [endProblem, setEndProblem] = useState<DateProblem | 'order'>(null);

  const focusStart = useCallback(() => startRef.current?.focus(), []);
  const { open, setOpen, placement, popRef } = useFieldPopover(rootRef, focusStart);

  const pattern = localeDatePattern(locale);
  const problemText = (p: DateProblem | 'order') =>
    p === 'format'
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

  return (
    <div
      ref={rootRef}
      className={classes}
      style={style}
      role="group"
      aria-labelledby={`${groupId}-label`}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <span className="lynn-dtfield-label" id={`${groupId}-label`}>
        {label}
        {required ? <span className="lynn-dtfield-req" aria-hidden="true"> *</span> : null}
      </span>
      <div className="lynn-dtfield-box">
        <DateInput
          {...common}
          inputRef={startRef}
          aria-label={`${label}, start date`}
          required={required}
          value={range.start}
          onProblem={setStartProblem}
          onCommit={(next) => {
            setStartProblem(null);
            if (next && range.end && compareIso(next, range.end) > 0) {
              setRange({ start: next, end: null });
            } else {
              setRange({ start: next, end: range.end });
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' && event.altKey) {
              event.preventDefault();
              setOpen(true);
            }
          }}
        />
        <span className="lynn-daterange-sep" aria-hidden="true">
          to
        </span>
        <DateInput
          {...common}
          aria-label={`${label}, end date`}
          required={required}
          value={range.end}
          onProblem={setEndProblem}
          onCommit={(next) => {
            if (next && range.start && compareIso(next, range.start) < 0) {
              setEndProblem('order');
              return;
            }
            setEndProblem(null);
            setRange({ start: range.start, end: next });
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
          aria-label={open ? 'Close calendar' : 'Choose date range'}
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
          className={`lynn-dtfield-pop lynn-dtfield-pop-${placement} lynn-daterange-pop`}
        >
          {presets && presets.length ? (
            <div className="lynn-daterange-presets" role="group" aria-label="Quick ranges">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  className="lynn-daterange-preset"
                  onClick={() => {
                    setStartProblem(null);
                    setEndProblem(null);
                    setRange({ start: preset.range.start, end: preset.range.end });
                    setOpen(false);
                    focusStart();
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          ) : null}
          <Calendar
            mode="range"
            range={range}
            onRangeChange={(next) => {
              setStartProblem(null);
              setEndProblem(null);
              setRange(next);
              if (next.start && next.end) {
                setOpen(false);
                focusStart();
              }
            }}
            months={months}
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
}
