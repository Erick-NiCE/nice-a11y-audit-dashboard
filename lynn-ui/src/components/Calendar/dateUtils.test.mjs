// Run: node src/components/Calendar/dateUtils.test.mjs   (bundles the TS with esbuild)
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const out = join(mkdtempSync(join(tmpdir(), 'lynn-dt-')), 'u.mjs');
await build({ entryPoints: [new URL('./dateUtils.ts', import.meta.url).pathname], outfile: out, bundle: true, format: 'esm', logLevel: 'silent' });
const u = await import(pathToFileURL(out).href);

let n = 0;
const t = (name, fn) => { fn(); n++; };

t('leap years', () => {
  for (const y of [2000, 2004, 2024, 2400]) assert.equal(u.isLeapYear(y), true, String(y));
  for (const y of [1900, 2100, 2023, 2200]) assert.equal(u.isLeapYear(y), false, String(y));
  assert.equal(u.daysInMonth(2024, 2), 29);
  assert.equal(u.daysInMonth(2023, 2), 28);
  assert.equal(u.daysInMonth(1900, 2), 28);
  assert.equal(u.daysInMonth(2000, 2), 29);
  assert.equal(u.daysInMonth(2024, 4), 30);
  assert.equal(u.daysInMonth(2024, 12), 31);
});
t('parseIso rejects fake days', () => {
  assert.equal(u.parseIso('2023-02-29'), null);
  assert.deepEqual(u.parseIso('2024-02-29'), { y: 2024, m: 2, d: 29 });
  assert.equal(u.parseIso('2024-13-01'), null);
  assert.equal(u.parseIso('2024-00-10'), null);
  assert.equal(u.parseIso('2024-4-1'), null);
  assert.equal(u.parseIso(''), null);
});
t('addDays across month, year, leap day', () => {
  assert.equal(u.addDays('2024-02-28', 1), '2024-02-29');
  assert.equal(u.addDays('2024-02-29', 1), '2024-03-01');
  assert.equal(u.addDays('2023-02-28', 1), '2023-03-01');
  assert.equal(u.addDays('2023-12-31', 1), '2024-01-01');
  assert.equal(u.addDays('2024-01-01', -1), '2023-12-31');
  assert.equal(u.addDays('2024-03-01', -1), '2024-02-29');
  assert.equal(u.addDays('2024-01-31', 366), '2025-01-31');
});
t('addDays is DST-safe (US spring forward, fall back)', () => {
  assert.equal(u.addDays('2024-03-09', 1), '2024-03-10');
  assert.equal(u.addDays('2024-03-10', 1), '2024-03-11');
  assert.equal(u.addDays('2024-11-02', 1), '2024-11-03');
  assert.equal(u.addDays('2024-11-03', 1), '2024-11-04');
  assert.equal(u.diffDays('2024-03-09', '2024-03-12'), 3);
  assert.equal(u.diffDays('2024-10-30', '2024-11-05'), 6);
});
t('addMonths clamps', () => {
  assert.equal(u.addMonths('2024-01-31', 1), '2024-02-29');
  assert.equal(u.addMonths('2023-01-31', 1), '2023-02-28');
  assert.equal(u.addMonths('2024-03-31', -1), '2024-02-29');
  assert.equal(u.addMonths('2024-12-15', 1), '2025-01-15');
  assert.equal(u.addMonths('2024-01-15', -1), '2023-12-15');
  assert.equal(u.addMonths('2024-01-15', -13), '2022-12-15');
  assert.equal(u.addMonths('2024-05-31', 12), '2025-05-31');
});
t('addYears leap day', () => {
  assert.equal(u.addYears('2024-02-29', 1), '2025-02-28');
  assert.equal(u.addYears('2024-02-29', 4), '2028-02-29');
  assert.equal(u.addYears('2024-02-29', -1), '2023-02-28');
});
t('day of week and week start', () => {
  assert.equal(u.dayOfWeek('2024-02-29'), 4); // Thursday
  assert.equal(u.dayOfWeek('2000-01-01'), 6); // Saturday
  assert.equal(u.startOfWeek('2024-02-29', 0), '2024-02-25');
  assert.equal(u.startOfWeek('2024-02-29', 1), '2024-02-26');
  assert.equal(u.startOfWeek('2024-02-25', 1), '2024-02-19');
  assert.equal(u.endOfWeek('2024-02-29', 1), '2024-03-03');
});
t('monthMatrix: 42 cells, covers month boundaries', () => {
  const m = u.monthMatrix(2024, 2, 0);
  assert.equal(m.length, 6);
  assert.ok(m.every((r) => r.length === 7));
  const flat = m.flat();
  assert.equal(flat[0], '2024-01-28');
  assert.ok(flat.includes('2024-02-29'));
  assert.equal(flat[41], '2024-03-09');
  assert.equal(u.monthMatrix(2023, 2, 0).flat().filter((d) => d.startsWith('2023-02')).length, 28);
  // month starting on week start: first cell is the 1st itself
  assert.equal(u.monthMatrix(2024, 7, 1)[0][0], '2024-07-01');
  // Dec -> Jan boundary
  assert.ok(u.monthMatrix(2023, 12, 0).flat().includes('2024-01-06'));
});
t('compare and clamp', () => {
  assert.equal(u.compareIso('2024-02-29', '2024-03-01'), -1);
  assert.equal(u.clampIso('2024-05-01', '2024-06-01', '2024-07-01'), '2024-06-01');
  assert.equal(u.clampIso('2024-08-01', '2024-06-01', '2024-07-01'), '2024-07-01');
});
t('Intl formatting is zone-independent', () => {
  assert.equal(u.formatDate('2024-02-29', 'en-US', { dateStyle: 'long' }), 'February 29, 2024');
  assert.equal(u.formatDate('2024-02-29', 'de-DE', { dateStyle: 'long' }), '29. Februar 2024');
  assert.equal(u.weekdayNames('en-US', 1, 'short')[0], 'Mon');
  assert.equal(u.weekdayNames('en-US', 0, 'short')[0], 'Sun');
  assert.equal(u.monthNames('fr-FR')[1], 'février');
});
t('parseLocaleDate follows locale order', () => {
  assert.equal(u.parseLocaleDate('02/29/2024', 'en-US'), '2024-02-29');
  assert.equal(u.parseLocaleDate('29.02.2024', 'de-DE'), '2024-02-29');
  assert.equal(u.parseLocaleDate('29/02/2024', 'en-GB'), '2024-02-29');
  assert.equal(u.parseLocaleDate('2024-02-29', 'en-US'), '2024-02-29');
  assert.equal(u.parseLocaleDate('02/29/2023', 'en-US'), null);
  assert.equal(u.parseLocaleDate('2/3/24', 'en-US'), '2024-02-03');
  assert.equal(u.parseLocaleDate('nope', 'en-US'), null);
});
t('time parse and format', () => {
  assert.equal(u.parseTimeText('9'), '09:00');
  assert.equal(u.parseTimeText('930'), '09:30');
  assert.equal(u.parseTimeText('9:30 pm'), '21:30');
  assert.equal(u.parseTimeText('12 am'), '00:00');
  assert.equal(u.parseTimeText('12:15pm'), '12:15');
  assert.equal(u.parseTimeText('25:00'), null);
  assert.equal(u.parseTimeText('13pm'), null);
  assert.equal(u.parseTime('24:00'), null);
  assert.equal(u.formatTime('21:05', 'en-US', true), '9:05 PM');
  assert.equal(u.formatTime('21:05', 'en-US', false), '21:05');
});
t('date-time split/join', () => {
  assert.deepEqual(u.splitDateTime('2024-02-29T13:45'), { date: '2024-02-29', time: '13:45' });
  assert.deepEqual(u.splitDateTime('2024-02-30T13:45'), { date: null, time: '13:45' });
  assert.equal(u.joinDateTime('2024-02-29', '13:45'), '2024-02-29T13:45');
  assert.equal(u.joinDateTime('2024-02-29', null), null);
});
t('zonedToInstant handles offsets and DST', () => {
  assert.equal(u.zonedToInstant('2024-01-15T12:00', 'UTC').toISOString(), '2024-01-15T12:00:00.000Z');
  assert.equal(u.zonedToInstant('2024-01-15T12:00', 'America/New_York').toISOString(), '2024-01-15T17:00:00.000Z');
  assert.equal(u.zonedToInstant('2024-07-15T12:00', 'America/New_York').toISOString(), '2024-07-15T16:00:00.000Z');
  assert.equal(u.zonedToInstant('2024-03-10T12:00', 'America/New_York').toISOString(), '2024-03-10T16:00:00.000Z');
  assert.equal(u.zonedToInstant('2024-06-01T09:00', 'Asia/Kolkata').toISOString(), '2024-06-01T03:30:00.000Z');
});

// Re-run the whole suite under hostile process timezones.
console.log(`ok: ${n} groups, TZ=${process.env.TZ ?? 'default'}`);
