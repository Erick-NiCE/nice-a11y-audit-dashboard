import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import {
  addDays,
  addMonths,
  addYears,
  clampIso,
  compareIso,
  endOfWeek,
  formatDate,
  localeWeekStart,
  monthMatrix,
  parseIso,
  startOfMonth,
  startOfWeek,
  todayIso,
  weekdayNames,
} from './dateUtils.js';
import type { IsoDate } from './dateUtils.js';
import { useControllable } from './useControllable.js';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from './icons.js';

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
export function Calendar(props: CalendarProps) {
  const {
    mode = 'single',
    value,
    defaultValue = null,
    onChange,
    range,
    defaultRange,
    onRangeChange,
    min,
    max,
    isDateDisabled,
    locale,
    weekStart: weekStartProp,
    months = 1,
    yearNav = false,
    showToday = true,
    autoFocus = false,
    'aria-label': ariaLabel,
    className,
    style,
  } = props;

  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const weekStart = weekStartProp ?? localeWeekStart(locale);

  const [single, setSingle] = useControllable<IsoDate | null>(value, defaultValue, onChange);
  const [rng, setRng] = useControllable<DateRange>(
    range,
    defaultRange ?? { start: null, end: null },
    onRangeChange,
  );
  const [hover, setHover] = useState<IsoDate | null>(null);

  const selectedSingle = parseIso(single) ? single : null;
  const start = parseIso(rng.start) ? rng.start : null;
  const end = parseIso(rng.end) ? rng.end : null;

  const today = todayIso();
  const seed = clampIso(
    (mode === 'single' ? selectedSingle : start) ?? today,
    min && parseIso(min) ? min : undefined,
    max && parseIso(max) ? max : undefined,
  );
  const [focus, setFocus] = useState<IsoDate>(seed);
  const [viewMonth, setViewMonth] = useState<IsoDate>(startOfMonth(seed));
  const wantFocus = useRef(autoFocus);

  const blocked = (d: IsoDate) =>
    (min != null && compareIso(d, min) < 0) ||
    (max != null && compareIso(d, max) > 0) ||
    (isDateDisabled ? isDateDisabled(d) : false);

  const shown = useMemo(
    () => Array.from({ length: months }, (_, i) => addMonths(viewMonth, i)),
    [viewMonth, months],
  );

  const inView = (d: IsoDate) => shown.some((m) => d.slice(0, 7) === m.slice(0, 7));
  const tabDate = inView(focus) ? focus : viewMonth;

  /** Move the roving focus to a day, bringing its month into view. */
  const moveTo = (d: IsoDate, takeFocus: boolean) => {
    const next = clampIso(d, min, max);
    wantFocus.current = takeFocus;
    setFocus(next);
    if (!inView(next)) {
      const first = shown[0]!;
      setViewMonth(compareIso(next, first) < 0 ? startOfMonth(next) : startOfMonth(addMonths(next, -(months - 1))));
    }
  };

  useEffect(() => {
    if (!wantFocus.current) return;
    wantFocus.current = false;
    rootRef.current?.querySelector<HTMLElement>(`[data-date="${tabDate}"]`)?.focus();
  });

  const pick = (d: IsoDate) => {
    if (blocked(d)) return;
    setFocus(d);
    if (mode === 'single') {
      setSingle(d);
      return;
    }
    if (!start || (start && end)) {
      setRng({ start: d, end: null });
    } else if (compareIso(d, start) < 0) {
      setRng({ start: d, end: start });
    } else {
      setRng({ start, end: d });
    }
    setHover(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-date]');
    if (!target) return;
    const current = target.dataset.date as IsoDate;
    let next: IsoDate | null = null;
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
    if (mode === 'range' && start && !end) setHover(clampIso(next, min, max));
  };

  const step = (months_: number) => {
    const nextView = addMonths(viewMonth, months_);
    setViewMonth(nextView);
    // Keep the roving stop inside what is visible without stealing focus.
    const candidate = addMonths(focus, months_);
    setFocus(clampIso(candidate, min, max));
  };

  const monthLabel = (m: IsoDate) => formatDate(m, locale, { month: 'long', year: 'numeric' });
  const names = weekdayNames(locale, weekStart, 'short');
  const longNames = weekdayNames(locale, weekStart, 'long');

  const rangeEnd = mode === 'range' ? (end ?? (start && hover && compareIso(hover, start) >= 0 ? hover : null)) : null;
  const previewing = mode === 'range' && start != null && end == null;

  const prevDisabled = min != null && compareIso(startOfMonth(addMonths(viewMonth, -1)), startOfMonth(min)) < 0;
  const lastShown = shown[shown.length - 1]!;
  const nextDisabled = max != null && compareIso(startOfMonth(addMonths(lastShown, 1)), startOfMonth(max)) > 0;

  const classes = ['lynn-calendar', months === 2 ? 'lynn-calendar-two' : null, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={rootRef}
      className={classes}
      style={style}
      role="group"
      aria-label={ariaLabel ?? (mode === 'range' ? 'Date range calendar' : 'Calendar')}
      onKeyDown={onKeyDown}
    >
      <div className="lynn-calendar-nav">
        <div className="lynn-calendar-nav-group">
          {yearNav ? (
            <button
              type="button"
              className="lynn-calendar-navbtn"
              aria-label="Previous year"
              onClick={() => step(-12)}
            >
              <ChevronsLeftIcon size={16} />
            </button>
          ) : null}
          <button
            type="button"
            className="lynn-calendar-navbtn"
            aria-label="Previous month"
            disabled={prevDisabled}
            onClick={() => step(-1)}
          >
            <ChevronLeftIcon size={16} />
          </button>
        </div>
        <div className="lynn-calendar-nav-group">
          <button
            type="button"
            className="lynn-calendar-navbtn"
            aria-label="Next month"
            disabled={nextDisabled}
            onClick={() => step(1)}
          >
            <ChevronRightIcon size={16} />
          </button>
          {yearNav ? (
            <button
              type="button"
              className="lynn-calendar-navbtn"
              aria-label="Next year"
              onClick={() => step(12)}
            >
              <ChevronsRightIcon size={16} />
            </button>
          ) : null}
        </div>
      </div>

      <div className="lynn-calendar-months">
        {shown.map((m, mi) => {
          const ymd = parseIso(m)!;
          const rows = monthMatrix(ymd.y, ymd.m, weekStart);
          const titleId = `${id}-t${mi}`;
          return (
            <div className="lynn-calendar-month" key={m}>
              <div
                className="lynn-calendar-title"
                id={titleId}
                aria-live="polite"
                aria-atomic="true"
              >
                {monthLabel(m)}
              </div>
              <table className="lynn-calendar-grid" role="grid" aria-labelledby={titleId}>
                <thead>
                  <tr>
                    {names.map((n, i) => (
                      <th key={i} scope="col" abbr={longNames[i]} className="lynn-calendar-weekday">
                        {n}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((d) => {
                        if (d.slice(0, 7) !== m.slice(0, 7)) {
                          return <td key={d} className="lynn-calendar-cell lynn-calendar-cell-empty" aria-hidden="true" />;
                        }
                        const isBlocked = blocked(d);
                        const isSingle = mode === 'single' && d === selectedSingle;
                        const isStart = mode === 'range' && d === start;
                        const isEnd = mode === 'range' && rangeEnd != null && d === rangeEnd && !!end;
                        const inRange =
                          mode === 'range' &&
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
                        return (
                          <td
                            key={d}
                            role="gridcell"
                            className={tdCls}
                            aria-selected={selected || inRange}
                          >
                            <button
                              type="button"
                              className={cls}
                              data-date={d}
                              tabIndex={d === tabDate ? 0 : -1}
                              aria-disabled={isBlocked || undefined}
                              aria-current={d === today ? 'date' : undefined}
                              aria-label={formatDate(d, locale, { dateStyle: 'full' })}
                              onClick={() => pick(d)}
                              onMouseEnter={() => previewing && setHover(d)}
                              onFocus={() => {
                                if (d !== focus) setFocus(d);
                              }}
                            >
                              {ymd && Number(d.slice(8))}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>

      {showToday ? (
        <div className="lynn-calendar-foot">
          <button
            type="button"
            className="lynn-calendar-today"
            disabled={blocked(today)}
            onClick={() => {
              moveTo(today, true);
              if (mode === 'single') pick(today);
            }}
          >
            Today
          </button>
        </div>
      ) : null}
    </div>
  );
}
