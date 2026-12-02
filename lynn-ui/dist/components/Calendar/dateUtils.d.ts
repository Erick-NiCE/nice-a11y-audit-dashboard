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
    m: number;
    d: number;
}
export declare function isLeapYear(y: number): boolean;
export declare function daysInMonth(y: number, m: number): number;
export declare function toIso({ y, m, d }: YMD): IsoDate;
/** Parse a strict `YYYY-MM-DD` that is a real calendar day, else `null`. */
export declare function parseIso(s: string | null | undefined): YMD | null;
export declare function addDays(iso: IsoDate, n: number): IsoDate;
/** Add months, clamping the day (Jan 31 + 1 month = Feb 28 or 29). */
export declare function addMonths(iso: IsoDate, n: number): IsoDate;
/** Add years, clamping Feb 29 to Feb 28 in a non-leap target. */
export declare function addYears(iso: IsoDate, n: number): IsoDate;
export declare function compareIso(a: IsoDate, b: IsoDate): number;
export declare function clampIso(iso: IsoDate, min?: IsoDate, max?: IsoDate): IsoDate;
export declare function startOfMonth(iso: IsoDate): IsoDate;
/** 0 = Sunday ... 6 = Saturday. */
export declare function dayOfWeek(iso: IsoDate): number;
/** Start of the week containing `iso`, for a given first day of the week. */
export declare function startOfWeek(iso: IsoDate, weekStart: number): IsoDate;
export declare function endOfWeek(iso: IsoDate, weekStart: number): IsoDate;
/** Whole days from a to b (b - a). */
export declare function diffDays(a: IsoDate, b: IsoDate): number;
/** The viewer's current local calendar day. */
export declare function todayIso(now?: Date): IsoDate;
/**
 * Six rows of seven days covering the month, always 42 cells so the grid never
 * changes height between months.
 */
export declare function monthMatrix(year: number, month: number, weekStart: number): IsoDate[][];
export declare function formatDate(iso: IsoDate, locale: string | undefined, options?: Intl.DateTimeFormatOptions): string;
/** Weekday names for a column header, starting at `weekStart`. */
export declare function weekdayNames(locale: string | undefined, weekStart: number, width?: 'narrow' | 'short' | 'long'): string[];
export declare function monthNames(locale: string | undefined, width?: 'long' | 'short'): string[];
/** First day of the week for a locale (0 = Sunday), via `Intl.Locale` when present. */
export declare function localeWeekStart(locale: string | undefined): number;
/**
 * Parse text a person typed. Accepts ISO (`2024-02-29`) and the locale's own
 * numeric order (`02/29/2024`, `29.02.2024`), with any non-digit separator.
 * Returns `null` for anything that is not a real day.
 */
export declare function parseLocaleDate(text: string, locale: string | undefined): IsoDate | null;
export declare function localeFieldOrder(locale: string | undefined): Array<'year' | 'month' | 'day'>;
export declare function parseTime(s: string | null | undefined): {
    h: number;
    min: number;
} | null;
export declare function toTime(h: number, min: number): string;
export declare function timeToMinutes(s: string): number;
export declare function formatTime(s: string, locale: string | undefined, hour12?: boolean): string;
/** True when the locale uses a 12-hour clock by default. */
export declare function localeUses12h(locale: string | undefined): boolean;
/**
 * Forgiving time parse: `9`, `930`, `9:30`, `9.30 pm`, `21:05`. A bare hour
 * with no meridiem is read as 24-hour.
 */
export declare function parseTimeText(text: string): string | null;
export declare function splitDateTime(v: string | null | undefined): {
    date: IsoDate | null;
    time: string | null;
};
export declare function joinDateTime(date: IsoDate | null, time: string | null): string | null;
/**
 * Turn a wall-clock date-time in a named IANA zone into a real instant. The
 * offset is solved by asking `Intl` what the zone's wall clock reads at the
 * guess, then correcting once more across a DST edge.
 */
export declare function zonedToInstant(value: string, timeZone: string): Date | null;
/** Numeric, zero-padded, locale-ordered text for an input: `02/29/2024`, `29.02.2024`. */
export declare function formatInputDate(iso: IsoDate | null, locale: string | undefined): string;
/** A hint for the field's shape in the locale, like `MM/DD/YYYY`. */
export declare function localeDatePattern(locale: string | undefined): string;
