/**
 * Playground entries for the datetime group (Calendar, DatePicker,
 * DateRangePicker, TimePicker, DateTimePicker, QueryBuilder, TransferList,
 * Tree). Same shape as GROUPS in registry.js; wired once there.
 *
 * Helpers are local (not imported from registry.js) so this file has no
 * import cycle with it.
 */

import { createElement as h, useState } from 'react';
import {
  Calendar,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  QueryBuilder,
  TimePicker,
  TransferList,
  Tree,
  createQuery,
} from '../dist/index.js';

const titleize = (v) => String(v).replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
const opts = (...values) => values.map((value) => ({ value: String(value), label: titleize(value) }));
const bool = (label, prop, offLabel = 'Off', onLabel = 'On') => ({
  label,
  prop,
  type: 'boolean',
  options: [
    { value: 'off', label: offLabel },
    { value: 'on', label: onLabel },
  ],
});
const on = (v) => v === 'on';
const raw = (expr, value) => ({ __raw: true, expr, value });

const LOCALES = [
  { value: 'en-US', label: 'English (US)' },
  { value: 'en-GB', label: 'English (UK)' },
  { value: 'de-DE', label: 'German' },
  { value: 'ja-JP', label: 'Japanese' },
];

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const shift = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return iso(d);
};

/* ---------- previews ---------- */

function CalendarPreview(s) {
  const [value, setValue] = useState(null);
  const [range, setRange] = useState({ start: null, end: null });
  const isRange = s.mode === 'range';
  return h(
    'div',
    { style: { display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' } },
    h(Calendar, {
      key: `${s.mode}-${s.months}-${s.locale}`,
      mode: s.mode,
      months: Number(s.months),
      yearNav: on(s.yearNav),
      showToday: on(s.showToday),
      locale: s.locale,
      value: isRange ? undefined : value,
      onChange: isRange ? undefined : setValue,
      range: isRange ? range : undefined,
      onRangeChange: isRange ? setRange : undefined,
      isDateDisabled: on(s.weekends)
        ? (d) => {
            const day = new Date(`${d}T12:00:00Z`).getUTCDay();
            return day === 0 || day === 6;
          }
        : undefined,
    }),
    h(
      'p',
      { style: { margin: 0, fontSize: 12, color: 'var(--lynn-color-text-secondary)' } },
      isRange ? `Range: ${range.start ?? 'none'} to ${range.end ?? 'none'}` : `Value: ${value ?? 'none'}`,
    ),
  );
}

function DatePickerPreview(s) {
  const [value, setValue] = useState(null);
  return h(
    'div',
    { style: { width: 280 } },
    h(DatePicker, {
      key: s.locale,
      label: 'Start date',
      value,
      onChange: setValue,
      locale: s.locale,
      disabled: on(s.disabled),
      required: on(s.required),
      error: on(s.error) ? 'Pick a start date' : undefined,
      help: on(s.limits) ? 'Next 30 days, weekdays only' : 'Type it or use the calendar',
      min: on(s.limits) ? shift(0) : undefined,
      max: on(s.limits) ? shift(30) : undefined,
      isDateDisabled: on(s.limits)
        ? (d) => [0, 6].includes(new Date(`${d}T12:00:00Z`).getUTCDay())
        : undefined,
    }),
  );
}

function DateRangePickerPreview(s) {
  const [value, setValue] = useState({ start: null, end: null });
  const presets = on(s.presets)
    ? [
        { label: 'Next 7 days', range: { start: shift(0), end: shift(6) } },
        { label: 'Next 30 days', range: { start: shift(0), end: shift(29) } },
      ]
    : undefined;
  return h(
    'div',
    { style: { width: 340 } },
    h(DateRangePicker, {
      key: s.locale,
      label: 'Reporting period',
      value,
      onChange: setValue,
      months: Number(s.months),
      presets,
      locale: s.locale,
      disabled: on(s.disabled),
    }),
  );
}

function TimePickerPreview(s) {
  const [value, setValue] = useState(null);
  return h(
    'div',
    { style: { width: 220 } },
    h(TimePicker, {
      key: `${s.hour12}-${s.step}`,
      label: 'Start time',
      value,
      onChange: setValue,
      step: Number(s.step),
      hour12: s.hour12 === 'auto' ? undefined : s.hour12 === '12h',
      min: on(s.business) ? '09:00' : undefined,
      max: on(s.business) ? '17:00' : undefined,
      disabled: on(s.disabled),
      help: on(s.business) ? 'Business hours only' : undefined,
    }),
  );
}

function DateTimePickerPreview(s) {
  const [value, setValue] = useState(null);
  return h(
    'div',
    { style: { width: 380 } },
    h(DateTimePicker, {
      label: 'Starts at',
      value,
      onChange: setValue,
      timeZone: s.timeZone === 'none' ? undefined : s.timeZone,
      hour12: s.hour12 === 'auto' ? undefined : s.hour12 === '12h',
      minDate: shift(0),
    }),
    h(
      'p',
      { style: { margin: '10px 0 0', fontSize: 12, color: 'var(--lynn-color-text-secondary)' } },
      `Value: ${value ?? 'incomplete'}`,
    ),
  );
}

const QB_FIELDS = [
  { id: 'name', label: 'Name', type: 'text' },
  { id: 'age', label: 'Age', type: 'number' },
  {
    id: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'paused', label: 'Paused' },
      { value: 'closed', label: 'Closed' },
    ],
  },
  { id: 'created', label: 'Created', type: 'date' },
  { id: 'vip', label: 'VIP', type: 'boolean' },
];

function QueryBuilderPreview(s) {
  const [meta, setMeta] = useState({ valid: false });
  return h(
    'div',
    { style: { width: '100%', maxWidth: 760 } },
    h(QueryBuilder, {
      key: s.maxDepth,
      fields: QB_FIELDS,
      maxDepth: Number(s.maxDepth),
      showSummary: on(s.summary),
      onChange: (_q, m) => setMeta(m),
      defaultValue: {
        id: 'root',
        combinator: 'and',
        rules: [
          { id: 'r-a', field: 'status', operator: 'in', value: ['active', 'paused'] },
          {
            id: 'g-b',
            combinator: 'or',
            rules: [
              { id: 'r-b', field: 'age', operator: 'gt', value: '30' },
              { id: 'r-c', field: 'name', operator: 'contains', value: '' },
            ],
          },
        ],
      },
    }),
    h(
      'p',
      { style: { margin: '10px 0 0', fontSize: 12, color: 'var(--lynn-color-text-secondary)' } },
      meta.valid ? 'Every rule is complete' : 'A rule still needs a value',
    ),
  );
}

const TRANSFER_ITEMS = [
  'Overview', 'Reports', 'Billing', 'Audit log', 'Users', 'Roles', 'Webhooks', 'API keys', 'Integrations', 'Branding',
].map((label) => ({ id: label.toLowerCase().replace(/\s+/g, '-'), label, disabled: label === 'Billing' }));

function TransferListPreview(s) {
  const [value, setValue] = useState(['overview']);
  return h(
    'div',
    { style: { width: '100%', maxWidth: 640 } },
    h(TransferList, {
      items: TRANSFER_ITEMS,
      value,
      onChange: setValue,
      searchable: on(s.searchable),
      sourceTitle: 'Available pages',
      targetTitle: 'Visible pages',
      listHeight: 200,
      disabled: on(s.disabled),
    }),
  );
}

const TREE_NODES = [
  {
    id: 'src',
    label: 'src',
    children: [
      {
        id: 'components',
        label: 'components',
        children: [
          { id: 'button', label: 'Button.tsx' },
          { id: 'calendar', label: 'Calendar.tsx' },
          { id: 'tree', label: 'Tree.tsx' },
        ],
      },
      { id: 'hooks', label: 'hooks', children: [{ id: 'use-reveal', label: 'useReveal.ts' }] },
      { id: 'index', label: 'index.ts' },
    ],
  },
  { id: 'docs', label: 'docs', children: [{ id: 'readme', label: 'README.md' }, { id: 'guide', label: 'guide.md', disabled: true }] },
  { id: 'empty', label: 'empty', children: [] },
  { id: 'pkg', label: 'package.json' },
];

function TreePreview(s) {
  return h(
    'div',
    { style: { width: 320 } },
    h(Tree, {
      key: s.selectionMode,
      nodes: TREE_NODES,
      selectionMode: s.selectionMode,
      defaultExpanded: ['src', 'components'],
      defaultSelected: s.selectionMode === 'none' ? [] : ['calendar'],
      'aria-label': 'Project files',
    }),
  );
}

/* ---------- entries ---------- */

export const GROUPS_DATETIME = [
  {
    id: 'datetime',
    label: 'Date, time and complex inputs',
    entries: [
      {
        id: 'calendar',
        name: 'Calendar',
        description: 'A month grid for one day or a range, with the full WAI-ARIA date-grid keyboard model.',
        usage:
          'control it with `value`/`onChange` (or `range`/`onRangeChange` in range mode); block days with `min`, `max` or `isDateDisabled`. Dates are `YYYY-MM-DD` strings.',
        dont:
          'pass a `Date` or a localized string as `value` - only `YYYY-MM-DD` is read, anything else renders as no selection.',
        groups: [
          { label: 'Mode', prop: 'mode', options: opts('single', 'range') },
          { label: 'Months', prop: 'months', options: opts(1, 2) },
          { label: 'Locale', prop: 'locale', options: LOCALES },
          bool('Year buttons', 'yearNav'),
          bool('Today shortcut', 'showToday', 'Hidden', 'Shown'),
          bool('Block weekends', 'weekends'),
        ],
        defaults: { mode: 'single', months: '1', locale: 'en-US', yearNav: 'off', showToday: 'on', weekends: 'off' },
        Preview: CalendarPreview,
        reactImports: ['useState'],
        hook: "const [value, setValue] = useState<string | null>(null);",
        el: (s) => ({
          t: 'Calendar',
          p: {
            mode: s.mode === 'single' ? undefined : s.mode,
            value: s.mode === 'single' ? raw('value', null) : undefined,
            onChange: s.mode === 'single' ? raw('setValue') : undefined,
            months: s.months === '1' ? undefined : 2,
            locale: s.locale === 'en-US' ? undefined : s.locale,
            yearNav: on(s.yearNav) || undefined,
            showToday: on(s.showToday) ? undefined : false,
          },
        }),
        block: true,
      },
      {
        id: 'date-picker',
        name: 'DatePicker',
        description: 'A date field you can type into or open as a calendar. Text follows the locale; the value is always `YYYY-MM-DD`.',
        usage:
          '`label` is required. Use `min`, `max` and `isDateDisabled` for limits; typed dates outside them are rejected with a message. Alt+ArrowDown opens the calendar.',
        dont:
          'pass `error=""` to mean valid - any string, even empty, marks the field invalid; pass `undefined`.',
        groups: [
          { label: 'Locale', prop: 'locale', options: LOCALES },
          bool('Limits', 'limits', 'None', 'Next 30 weekdays'),
          bool('Required', 'required'),
          bool('Error', 'error'),
          bool('State', 'disabled', 'Enabled', 'Disabled'),
        ],
        defaults: { locale: 'en-US', limits: 'off', required: 'off', error: 'off', disabled: 'off' },
        Preview: DatePickerPreview,
        reactImports: ['useState'],
        hook: "const [date, setDate] = useState<string | null>(null);",
        el: (s) => ({
          t: 'DatePicker',
          p: {
            label: 'Start date',
            value: raw('date', null),
            onChange: raw('setDate'),
            locale: s.locale === 'en-US' ? undefined : s.locale,
            required: on(s.required) || undefined,
            error: on(s.error) ? 'Pick a start date' : undefined,
            disabled: on(s.disabled) || undefined,
          },
        }),
      },
      {
        id: 'date-range-picker',
        name: 'DateRangePicker',
        description: 'Two linked date fields and a range calendar with hover preview and optional quick ranges.',
        usage:
          'treat `end: null` as "still choosing". Pass `presets` for shortcuts and use `months={1}` on narrow screens. An end before the start is rejected, not swapped.',
        dont:
          'read the range as complete before checking `end` - the first click reports `{ start, end: null }`.',
        groups: [
          { label: 'Months', prop: 'months', options: opts(1, 2) },
          { label: 'Locale', prop: 'locale', options: LOCALES },
          bool('Presets', 'presets', 'None', 'Next 7 / 30 days'),
          bool('State', 'disabled', 'Enabled', 'Disabled'),
        ],
        defaults: { months: '2', locale: 'en-US', presets: 'on', disabled: 'off' },
        Preview: DateRangePickerPreview,
        reactImports: ['useState'],
        hook: "const [range, setRange] = useState({ start: null, end: null });",
        el: (s) => ({
          t: 'DateRangePicker',
          p: {
            label: 'Reporting period',
            value: raw('range'),
            onChange: raw('setRange'),
            months: s.months === '2' ? undefined : 1,
            locale: s.locale === 'en-US' ? undefined : s.locale,
            disabled: on(s.disabled) || undefined,
          },
        }),
        block: true,
      },
      {
        id: 'time-picker',
        name: 'TimePicker',
        description: 'A combobox with a list of times. Typing is forgiving; the value is always 24-hour `HH:mm`.',
        usage:
          '`step` sets list spacing; `min` and `max` bound both the list and typed text, so business hours are two props. Typed times between list steps are still valid.',
        dont:
          'pass a display string like `"9:30 PM"` as `value` - only `HH:mm`.',
        groups: [
          { label: 'Step (min)', prop: 'step', options: opts(15, 30, 60) },
          { label: 'Clock', prop: 'hour12', options: [{ value: 'auto', label: 'Locale' }, { value: '12h', label: '12-hour' }, { value: '24h', label: '24-hour' }] },
          bool('Hours', 'business', 'All day', '9 to 5'),
          bool('State', 'disabled', 'Enabled', 'Disabled'),
        ],
        defaults: { step: '30', hour12: 'auto', business: 'off', disabled: 'off' },
        Preview: TimePickerPreview,
        reactImports: ['useState'],
        hook: "const [time, setTime] = useState<string | null>(null);",
        el: (s) => ({
          t: 'TimePicker',
          p: {
            label: 'Start time',
            value: raw('time', null),
            onChange: raw('setTime'),
            step: s.step === '30' ? undefined : Number(s.step),
            hour12: s.hour12 === 'auto' ? undefined : s.hour12 === '12h',
            min: on(s.business) ? '09:00' : undefined,
            max: on(s.business) ? '17:00' : undefined,
          },
        }),
      },
      {
        id: 'date-time-picker',
        name: 'DateTimePicker',
        description: 'A date and a time picked together. Lynn-designed (Lyra has none); the value is a zone-less wall clock.',
        usage:
          'the value is `YYYY-MM-DDTHH:mm` and `onChange` gives `null` until both halves are set. Pass `timeZone` to label the zone and convert with `zonedToInstant`.',
        dont:
          '`new Date(value)` the result and assume a zone - that parses in the browser’s zone, not yours.',
        groups: [
          { label: 'Zone', prop: 'timeZone', options: [{ value: 'none', label: 'None' }, { value: 'America/New_York', label: 'New York' }, { value: 'Asia/Kolkata', label: 'Kolkata' }] },
          { label: 'Clock', prop: 'hour12', options: [{ value: 'auto', label: 'Locale' }, { value: '12h', label: '12-hour' }, { value: '24h', label: '24-hour' }] },
        ],
        defaults: { timeZone: 'America/New_York', hour12: 'auto' },
        Preview: DateTimePickerPreview,
        reactImports: ['useState'],
        hook: "const [at, setAt] = useState<string | null>(null);",
        el: (s) => ({
          t: 'DateTimePicker',
          p: {
            label: 'Starts at',
            value: raw('at', null),
            onChange: raw('setAt'),
            timeZone: s.timeZone === 'none' ? undefined : s.timeZone,
            hour12: s.hour12 === 'auto' ? undefined : s.hour12 === '12h',
          },
        }),
        block: true,
      },
      {
        id: 'query-builder',
        name: 'QueryBuilder',
        description: 'Filter conditions as rows of field, operator and value, joined by AND or OR, with nestable groups.',
        usage:
          'start from `createQuery()`; `onChange` gives the tree and `{ valid }`, so gate Apply on it. Operators follow the field type; values are strings.',
        dont:
          'swap a rule’s `field` in your own state without resetting its `operator` and `value` - the operator may not exist for the new type.',
        groups: [
          { label: 'Max depth', prop: 'maxDepth', options: opts(1, 2, 3) },
          bool('Summary', 'summary', 'Hidden', 'Shown'),
        ],
        defaults: { maxDepth: '3', summary: 'on' },
        Preview: QueryBuilderPreview,
        reactImports: ['useState'],
        hook: "const [query, setQuery] = useState(createQuery());\nconst fields = [\n  { id: 'name', label: 'Name', type: 'text' },\n  { id: 'age', label: 'Age', type: 'number' },\n];",
        imports: ['createQuery'],
        el: (s) => ({
          t: 'QueryBuilder',
          p: {
            fields: raw('fields'),
            value: raw('query'),
            onChange: raw('(q) => setQuery(q)'),
            maxDepth: s.maxDepth === '3' ? undefined : Number(s.maxDepth),
            showSummary: on(s.summary) ? undefined : false,
          },
        }),
        block: true,
      },
      {
        id: 'transfer-list',
        name: 'TransferList',
        description: 'A dual list: check items on the left, move them right, and back. Every row is a real checkbox.',
        usage:
          '`items` is the full set and `value` is the ids on the right, in the order they were moved. Add `searchable` past about ten items.',
        dont:
          'pass hundreds of items - rows are not virtualized.',
        groups: [bool('Filter boxes', 'searchable', 'Off', 'On'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { searchable: 'on', disabled: 'off' },
        Preview: TransferListPreview,
        reactImports: ['useState'],
        hook: "const [shown, setShown] = useState(['overview']);\nconst items = [{ id: 'overview', label: 'Overview' }, { id: 'reports', label: 'Reports' }];",
        el: (s) => ({
          t: 'TransferList',
          p: {
            items: raw('items'),
            value: raw('shown'),
            onChange: raw('setShown'),
            searchable: on(s.searchable) || undefined,
          },
        }),
        block: true,
      },
      {
        id: 'tree',
        name: 'Tree',
        description: 'An expandable, selectable tree following the WAI-ARIA tree pattern, with roving focus and type-ahead.',
        usage:
          'pass nested `{ id, label, children }`. Arrows move and open, Home/End jump, `*` opens a level, letters jump to a label, Space selects.',
        dont:
          'reuse an id in two branches - expansion and focus key off it.',
        groups: [{ label: 'Selection', prop: 'selectionMode', options: opts('single', 'multiple', 'none') }],
        defaults: { selectionMode: 'single' },
        Preview: TreePreview,
        el: (s) => ({
          t: 'Tree',
          p: {
            nodes: raw('nodes'),
            selectionMode: s.selectionMode === 'single' ? undefined : s.selectionMode,
            'aria-label': 'Project files',
          },
        }),
        hook: "const nodes = [\n  { id: 'src', label: 'src', children: [{ id: 'index', label: 'index.ts' }] },\n  { id: 'pkg', label: 'package.json' },\n];",
        block: true,
      },
    ],
  },
];
