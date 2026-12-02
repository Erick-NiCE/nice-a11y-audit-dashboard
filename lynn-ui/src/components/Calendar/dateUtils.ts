/**
 * In-house date math for the datetime group. No date library.
 *
 * A calendar day is an ISO string `YYYY-MM-DD` (an `IsoDate`). It carries no
 * time and no zone, so it cannot shift across a timezone or DST boundary: all
 * arithmetic goes through `Date.UTC`, and all formatting through `Intl` with
 * `timeZone: 'UTC'`. The only place a real `Date` enters is `todayIso`, which
 * reads the viewer's local calendar day once.
 *
 * A wall-clock time is `HH:mm`; a date-time is `YYYY-MM-DDTHH:mm`.
 */

export type IsoDate = string;

export interface YMD {
  y: number;
  m: number; // 1-12
  d: number; // 1-31
}

const pad = (n: number, w = 2) => String(n).padStart(w, '0');

export function isLeapYear(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

export function daysInMonth(y: number, m: number): number {
  // Day 0 of the next month is the last day of this one; UTC so no DST.
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

export function toIso({ y, m, d }: YMD): IsoDate {
  return `${pad(y, 4)}-${pad(m)}-${pad(d)}`;
}

/** Parse a strict `YYYY-MM-DD` that is a real calendar day, else `null`. */
export function parseIso(s: string | null | undefined): YMD | null {
  if (!s) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > daysInMonth(y, m)) return null;
  return { y, m, d };
}

function utcMs(ymd: YMD): number {
  const date = new Date(0);
  // setUTCFullYear keeps years 0-99 from being read as 1900+.
  date.setUTCFullYear(ymd.y, ymd.m - 1, ymd.d);
  return date.getTime();
}

function fromUtcMs(ms: number): YMD {
  const date = new Date(ms);
  return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}

const DAY_MS = 86_400_000;

export function addDays(iso: IsoDate, n: number): IsoDate {
  const ymd = parseIso(iso);
  if (!ymd) return iso;
  return toIso(fromUtcMs(utcMs(ymd) + n * DAY_MS));
}

/** Add months, clamping the day (Jan 31 + 1 month = Feb 28 or 29). */
export function addMonths(iso: IsoDate, n: number): IsoDate {
  const ymd = parseIso(iso);
  if (!ymd) return iso;
  const index = ymd.y * 12 + (ymd.m - 1) + n;
  const y = Math.floor(index / 12);
  const m = (index % 12 + 12) % 12 + 1;
  return toIso({ y, m, d: Math.min(ymd.d, daysInMonth(y, m)) });
}

/** Add years, clamping Feb 29 to Feb 28 in a non-leap target. */
export function addYears(iso: IsoDate, n: number): IsoDate {
  return addMonths(iso, n * 12);
}

export function compareIso(a: IsoDate, b: IsoDate): number {
  return a < b ? -1 : a > b ? 1 : 0; // fixed-width ISO sorts lexically
}

export function clampIso(iso: IsoDate, min?: IsoDate, max?: IsoDate): IsoDate {
  if (min && compareIso(iso, min) < 0) return min;
  if (max && compareIso(iso, max) > 0) return max;
  return iso;
}

export function startOfMonth(iso: IsoDate): IsoDate {
  const ymd = parseIso(iso);
  return ymd ? toIso({ ...ymd, d: 1 }) : iso;
}

/** 0 = Sunday ... 6 = Saturday. */
export function dayOfWeek(iso: IsoDate): number {
  const ymd = parseIso(iso);
  return ymd ? new Date(utcMs(ymd)).getUTCDay() : 0;
}

/** Start of the week containing `iso`, for a given first day of the week. */
export function startOfWeek(iso: IsoDate, weekStart: number): IsoDate {
  return addDays(iso, -((dayOfWeek(iso) - weekStart + 7) % 7));
}

export function endOfWeek(iso: IsoDate, weekStart: number): IsoDate {
  return addDays(startOfWeek(iso, weekStart), 6);
}

/** Whole days from a to b (b - a). */
export function diffDays(a: IsoDate, b: IsoDate): number {
  const x = parseIso(a);
  const y = parseIso(b);
  if (!x || !y) return 0;
  return Math.round((utcMs(y) - utcMs(x)) / DAY_MS);
}

/** The viewer's current local calendar day. */
export function todayIso(now: Date = new Date()): IsoDate {
  return toIso({ y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() });
}

/**
 * Six rows of seven days covering the month, always 42 cells so the grid never
 * changes height between months.
 */
export function monthMatrix(year: number, month: number, weekStart: number): IsoDate[][] {
  const first = toIso({ y: year, m: month, d: 1 });
  const gridStart = startOfWeek(first, weekStart);
  const rows: IsoDate[][] = [];
  for (let r = 0; r < 6; r++) {
    const row: IsoDate[] = [];
    for (let c = 0; c < 7; c++) row.push(addDays(gridStart, r * 7 + c));
    rows.push(row);
  }
  return rows;
}

/* ---------- Intl formatting (always UTC so no zone drift) ---------- */

export function formatDate(
  iso: IsoDate,
  locale: string | undefined,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' },
): string {
  const ymd = parseIso(iso);
  if (!ymd) return '';
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(new Date(utcMs(ymd)));
}

/** Weekday names for a column header, starting at `weekStart`. */
export function weekdayNames(
  locale: string | undefined,
  weekStart: number,
  width: 'narrow' | 'short' | 'long' = 'short',
): string[] {
  const fmt = new Intl.DateTimeFormat(locale, { weekday: width, timeZone: 'UTC' });
  // 2023-01-01 is a Sunday.
  return Array.from({ length: 7 }, (_, i) =>
    fmt.format(new Date(Date.UTC(2023, 0, 1 + ((weekStart + i) % 7)))),
  );
}

export function monthNames(locale: string | undefined, width: 'long' | 'short' = 'long'): string[] {
  const fmt = new Intl.DateTimeFormat(locale, { month: width, timeZone: 'UTC' });
  return Array.from({ length: 12 }, (_, m) => fmt.format(new Date(Date.UTC(2023, m, 1))));
}

/** First day of the week for a locale (0 = Sunday), via `Intl.Locale` when present. */
export function localeWeekStart(locale: string | undefined): number {
  try {
    const loc = new Intl.Locale(locale ?? new Intl.DateTimeFormat().resolvedOptions().locale) as Intl.Locale & {
      weekInfo?: { firstDay: number };
      getWeekInfo?: () => { firstDay: number };
    };
    const info = loc.getWeekInfo ? loc.getWeekInfo() : loc.weekInfo;
    if (info) return info.firstDay % 7; // Intl uses 1-7 with 7 = Sunday
  } catch {
    /* fall through */
  }
  return 0;
}

/**
 * Parse text a person typed. Accepts ISO (`2024-02-29`) and the locale's own
 * numeric order (`02/29/2024`, `29.02.2024`), with any non-digit separator.
 * Returns `null` for anything that is not a real day.
 */
export function parseLocaleDate(text: string, locale: string | undefined): IsoDate | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  const iso = parseIso(trimmed);
  if (iso) return toIso(iso);
  const nums = trimmed.split(/\D+/).filter(Boolean);
  if (nums.length !== 3) return null;
  const order = localeFieldOrder(locale);
  const pick: Record<string, number> = {};
  order.forEach((field, i) => (pick[field] = Number(nums[i])));
  let y = pick.year;
  if (nums[order.indexOf('year')]!.length <= 2) y += y < 70 ? 2000 : 1900;
  const ymd = { y, m: pick.month, d: pick.day };
  return parseIso(toIso(ymd)) ? toIso(ymd) : null;
}

export function localeFieldOrder(locale: string | undefined): Array<'year' | 'month' | 'day'> {
  const parts = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
  }).formatToParts(new Date(Date.UTC(2023, 10, 25)));
  return parts
    .map((p) => p.type)
    .filter((t): t is 'year' | 'month' | 'day' => t === 'year' || t === 'month' || t === 'day');
}

/* ---------- time ---------- */

export function parseTime(s: string | null | undefined): { h: number; min: number } | null {
  if (!s) return null;
  const match = /^(\d{2}):(\d{2})$/.exec(s);
  if (!match) return null;
  const h = Number(match[1]);
  const min = Number(match[2]);
  return h > 23 || min > 59 ? null : { h, min };
}

export function toTime(h: number, min: number): string {
  return `${pad(h)}:${pad(min)}`;
}

export function timeToMinutes(s: string): number {
  const t = parseTime(s);
  return t ? t.h * 60 + t.min : 0;
}

export function formatTime(s: string, locale: string | undefined, hour12?: boolean): string {
  const t = parseTime(s);
  if (!t) return '';
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
    hour12,
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2023, 0, 1, t.h, t.min)));
}

/** True when the locale uses a 12-hour clock by default. */
export function localeUses12h(locale: string | undefined): boolean {
  // A 12-hour clock prints a day period (AM/PM) for 13:00; a 24-hour one does not.
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', timeZone: 'UTC' })
    .formatToParts(new Date(Date.UTC(2023, 0, 1, 13)))
    .some((p) => p.type === 'dayPeriod');
}

/**
 * Forgiving time parse: `9`, `930`, `9:30`, `9.30 pm`, `21:05`. A bare hour
 * with no meridiem is read as 24-hour.
 */
export function parseTimeText(text: string): string | null {
  const t = text.trim().toLowerCase();
  if (!t) return null;
  const match = /^(\d{1,2})(?::|\.)?(\d{2})?\s*([ap])?\.?m?\.?$/.exec(t);
  if (!match) return null;
  let h = Number(match[1]);
  const min = match[2] ? Number(match[2]) : 0;
  const mer = match[3];
  if (mer) {
    if (h < 1 || h > 12) return null;
    h = (h % 12) + (mer === 'p' ? 12 : 0);
  }
  if (h > 23 || min > 59) return null;
  return toTime(h, min);
}

/* ---------- date-time ---------- */

export function splitDateTime(v: string | null | undefined): { date: IsoDate | null; time: string | null } {
  if (!v) return { date: null, time: null };
  const [d, t] = v.split('T');
  return { date: parseIso(d) ? d! : null, time: t && parseTime(t.slice(0, 5)) ? t.slice(0, 5) : null };
}

export function joinDateTime(date: IsoDate | null, time: string | null): string | null {
  return date && time ? `${date}T${time}` : null;
}

/**
 * Turn a wall-clock date-time in a named IANA zone into a real instant. The
 * offset is solved by asking `Intl` what the zone's wall clock reads at the
 * guess, then correcting once more across a DST edge.
 */
export function zonedToInstant(value: string, timeZone: string): Date | null {
  const { date, time } = splitDateTime(value);
  const ymd = parseIso(date);
  const t = parseTime(time);
  if (!ymd || !t) return null;
  const wall = Date.UTC(ymd.y, ymd.m - 1, ymd.d, t.h, t.min);
  const offsetAt = (ms: number) => {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    }).formatToParts(new Date(ms));
    const get = (type: string) => Number(parts.find((p) => p.type === type)!.value);
    const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
    return asUtc - Math.floor(ms / 1000) * 1000;
  };
  let guess = wall - offsetAt(wall);
  guess = wall - offsetAt(guess);
  return new Date(guess);
}

/* ---------- input helpers ---------- */

/** Numeric, zero-padded, locale-ordered text for an input: `02/29/2024`, `29.02.2024`. */
export function formatInputDate(iso: IsoDate | null, locale: string | undefined): string {
  if (!iso) return '';
  return formatDate(iso, locale, { year: 'numeric', month: '2-digit', day: '2-digit' });
}

/** A hint for the field's shape in the locale, like `MM/DD/YYYY`. */
export function localeDatePattern(locale: string | undefined): string {
  const sample = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
  }).formatToParts(new Date(Date.UTC(2023, 10, 25)));
  return sample
    .map((p) => {
      if (p.type === 'year') return 'YYYY';
      if (p.type === 'month') return 'MM';
      if (p.type === 'day') return 'DD';
      return p.value;
    })
    .join('');
}
