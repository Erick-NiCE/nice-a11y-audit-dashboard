import { useId, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { DatePicker } from '../DatePicker/DatePicker.js';
import { TimePicker } from '../TimePicker/TimePicker.js';
import { joinDateTime, splitDateTime } from '../Calendar/dateUtils.js';
import type { IsoDate } from '../Calendar/dateUtils.js';
import { useControllable } from '../Calendar/useControllable.js';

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
export function DateTimePicker(props: DateTimePickerProps) {
  const {
    label,
    value,
    defaultValue = null,
    onChange,
    minDate,
    maxDate,
    isDateDisabled,
    step,
    hour12,
    locale,
    weekStart,
    timeZone,
    help,
    error,
    disabled,
    required,
    className,
    style,
  } = props;

  const uid = useId();
  // The two halves are held separately so a half-entered value is not lost.
  const [full, setFull] = useControllable<string | null>(value, defaultValue, onChange);
  const parts = useMemo(() => splitDateTime(full), [full]);

  // Uncontrolled half-state: if only one part is chosen, `full` is null, so
  // remember it locally by keying on what the pickers report.
  const [draft, setDraft] = useState<{ date: IsoDate | null; time: string | null } | undefined>(undefined);
  const date = parts.date ?? draft?.date ?? null;
  const time = parts.time ?? draft?.time ?? null;

  const update = (nextDate: IsoDate | null, nextTime: string | null) => {
    setDraft({ date: nextDate, time: nextTime });
    setFull(joinDateTime(nextDate, nextTime));
  };

  const zoneLabel = useMemo(() => {
    if (!timeZone) return null;
    try {
      const abbr = new Intl.DateTimeFormat(locale, { timeZone, timeZoneName: 'short' })
        .formatToParts(new Date())
        .find((p) => p.type === 'timeZoneName')?.value;
      return abbr ? `${timeZone} (${abbr})` : timeZone;
    } catch {
      return timeZone;
    }
  }, [timeZone, locale]);

  const hint = help ?? (zoneLabel ? `Time zone: ${zoneLabel}` : undefined);

  return (
    <div
      className={['lynn-datetimepicker', className].filter(Boolean).join(' ')}
      style={style}
      role="group"
      aria-labelledby={`${uid}-label`}
    >
      <span className="lynn-dtfield-label" id={`${uid}-label`}>
        {label}
        {required ? <span className="lynn-dtfield-req" aria-hidden="true"> *</span> : null}
      </span>
      <div className="lynn-datetimepicker-row">
        <DatePicker
          label="Date"
          value={date}
          onChange={(next) => update(next, time)}
          min={minDate}
          max={maxDate}
          isDateDisabled={isDateDisabled}
          locale={locale}
          weekStart={weekStart}
          disabled={disabled}
          required={required}
          invalid={error != null}
          className="lynn-datetimepicker-date"
        />
        <TimePicker
          label="Time"
          value={time}
          onChange={(next) => update(date, next)}
          step={step}
          hour12={hour12}
          locale={locale}
          disabled={disabled}
          required={required}
          invalid={error != null}
          className="lynn-datetimepicker-time"
        />
      </div>
      {error != null || hint ? (
        <p className={error != null ? 'lynn-dtfield-msg lynn-dtfield-msg-error' : 'lynn-dtfield-msg'} role={error != null ? 'alert' : undefined}>
          {error ?? hint}
        </p>
      ) : null}
    </div>
  );
}
