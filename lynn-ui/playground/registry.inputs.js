/**
 * Playground entries for the inputs group (Lyra forms). Same shape as GROUPS in
 * registry.js; wired once there. Every entry uses a `Preview` (the controls
 * hold their own state) and `el` only to write the snippet, so none of these
 * need a `COMPONENTS` registration. Helpers are local to avoid a circular
 * import with registry.js.
 */
import { createElement as h, useState } from 'react';
import {
  Autocomplete,
  Checkbox,
  CheckboxGroup,
  Chip,
  ChipGroup,
  FileUpload,
  FormField,
  Label,
  NumberField,
  Radio,
  RadioGroup,
  RangeSlider,
  Select,
  Slider,
  Textarea,
  ToggleGroup,
  IconBolt,
} from '../dist/index.js';

const raw = (expr, value) => ({ __raw: true, expr, value });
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
const TONES = ['blue', 'electric-blue', 'indigo', 'emerald', 'teal', 'coral', 'lynn'];
const toneGroup = (label = 'Tone', prop = 'tone') => ({ label, prop, options: opts(...TONES) });

const REGIONS = [
  { value: 'us-east', label: 'US East', description: 'Virginia' },
  { value: 'us-west', label: 'US West', description: 'Oregon' },
  { value: 'eu-west', label: 'EU West', description: 'Ireland' },
  { value: 'eu-central', label: 'EU Central', description: 'Frankfurt' },
  { value: 'ap-south', label: 'Asia Pacific South', description: 'Mumbai' },
  { value: 'ap-east', label: 'Asia Pacific East', description: 'Tokyo' },
  { value: 'sa-east', label: 'South America', description: 'Sao Paulo', disabled: true },
  { value: 'af-south', label: 'Africa South', description: 'Cape Town' },
];
const CITIES = ['Atlanta', 'Austin', 'Berlin', 'Boston', 'Chicago', 'Denver', 'Dublin', 'London', 'Madrid', 'Mumbai', 'Paris', 'Portland', 'Seattle', 'Tokyo'].map(
  (c) => ({ value: c.toLowerCase(), label: c })
);
const REGIONS_CODE = `const regions = [
  { value: 'us-east', label: 'US East', description: 'Virginia' },
  { value: 'eu-west', label: 'EU West', description: 'Ireland' },
  { value: 'ap-south', label: 'Asia Pacific South', description: 'Mumbai' },
];`;

/* ---------- previews ---------- */

function FormFieldPreview(s) {
  const [v, setV] = useState('eu-west');
  return h(
    'div',
    { style: { width: 320 } },
    h(
      FormField,
      {
        label: 'Region',
        help: on(s.help) ? 'Where your data is stored.' : undefined,
        error: on(s.error) ? 'Pick a region to continue.' : undefined,
        required: on(s.required),
        optional: on(s.optional) && !on(s.required),
        disabled: on(s.disabled),
      },
      h(Select, { options: REGIONS, value: on(s.error) ? null : v, onChange: setV })
    )
  );
}

function CheckboxPreview(s) {
  const [a, setA] = useState(true);
  return h(Checkbox, {
    checked: a,
    onChange: setA,
    label: 'Email me about releases',
    description: on(s.description) ? 'About once a month.' : undefined,
    indeterminate: on(s.indeterminate),
    disabled: on(s.disabled),
    invalid: on(s.invalid),
  });
}

function CheckboxGroupPreview(s) {
  const [v, setV] = useState(['email']);
  const all = v.length === 3;
  return h(
    'div',
    { style: { width: 320, display: 'grid', gap: 12 } },
    h(Checkbox, {
      label: 'Select all',
      checked: all,
      indeterminate: v.length > 0 && !all,
      onChange: (on) => setV(on ? ['email', 'sms', 'push'] : []),
    }),
    h(
      FormField,
      { label: 'Notify me by', group: true, error: on(s.error) ? 'Choose at least one.' : undefined, disabled: on(s.disabled) },
      h(
        CheckboxGroup,
        { value: v, onChange: setV, orientation: s.orientation },
        h(Checkbox, { value: 'email', label: 'Email' }),
        h(Checkbox, { value: 'sms', label: 'SMS' }),
        h(Checkbox, { value: 'push', label: 'Push' })
      )
    )
  );
}

function RadioPreview(s) {
  const [v, setV] = useState('a');
  return h(
    RadioGroup,
    { value: v, onChange: setV, ariaLabel: 'Plan', disabled: on(s.disabled) },
    h(Radio, { value: 'a', label: 'Standard', description: 'Included' }),
    h(Radio, { value: 'b', label: 'Premium' })
  );
}

function RadioGroupPreview(s) {
  const [v, setV] = useState('pro');
  return h(
    'div',
    { style: { width: 360 } },
    h(
      FormField,
      { label: 'Plan', group: true, required: true, error: on(s.error) ? 'Pick a plan.' : undefined },
      h(
        RadioGroup,
        { value: on(s.error) ? null : v, onChange: setV, orientation: s.orientation, disabled: on(s.disabled) },
        h(Radio, { value: 'free', label: 'Free' }),
        h(Radio, { value: 'pro', label: 'Pro', description: 'Per seat, billed yearly' }),
        h(Radio, { value: 'team', label: 'Team' })
      )
    )
  );
}

function SelectPreview(s) {
  const multiple = on(s.multiple);
  const [one, setOne] = useState('eu-west');
  const [many, setMany] = useState(['us-east', 'eu-west']);
  return h(
    'div',
    { style: { width: 300 } },
    h(
      FormField,
      { label: 'Region', error: on(s.invalid) ? 'Select a region.' : undefined, disabled: on(s.disabled) },
      h(Select, {
        options: REGIONS,
        multiple,
        searchable: on(s.searchable),
        value: multiple ? many : one,
        onChange: multiple ? setMany : setOne,
        placeholder: 'Choose a region',
      })
    )
  );
}

function AutocompletePreview(s) {
  const [v, setV] = useState('');
  const [picked, setPicked] = useState(null);
  return h(
    'div',
    { style: { width: 300, display: 'grid', gap: 8 } },
    h(
      FormField,
      { label: 'City', disabled: on(s.disabled) },
      h(Autocomplete, {
        options: CITIES,
        value: v,
        onChange: setV,
        onSelect: setPicked,
        openOnFocus: on(s.openOnFocus),
        loading: on(s.loading),
        placeholder: 'Start typing',
      })
    ),
    h('span', { style: { fontSize: 12, color: 'var(--lynn-color-text-secondary)' } }, picked ? `Picked: ${picked.label}` : 'Nothing picked yet')
  );
}

function TextareaPreview(s) {
  const [v, setV] = useState('');
  return h(
    'div',
    { style: { width: 340 } },
    h(
      FormField,
      { label: 'Notes', error: on(s.invalid) ? 'Add a note before saving.' : undefined, disabled: on(s.disabled) },
      h(Textarea, {
        value: v,
        onChange: setV,
        autosize: on(s.autosize),
        resizable: on(s.resizable),
        counter: on(s.counter),
        maxLength: on(s.counter) ? 120 : undefined,
        rows: 3,
        maxRows: 6,
        placeholder: 'What should the reviewer know?',
      })
    )
  );
}

function NumberFieldPreview(s) {
  const [v, setV] = useState(4);
  return h(
    FormField,
    { label: 'Seats', disabled: on(s.disabled), error: on(s.invalid) ? 'Between 1 and 50.' : undefined },
    h(NumberField, {
      value: v,
      onChange: setV,
      min: 1,
      max: 50,
      step: Number(s.step),
      unit: on(s.unit) ? 'seats' : undefined,
      hideSteppers: on(s.hideSteppers),
    })
  );
}

function SliderPreview(s) {
  const [v, setV] = useState(40);
  return h(
    'div',
    { style: { width: 320 } },
    h(
      FormField,
      { label: 'Volume', disabled: on(s.disabled) },
      h(Slider, { value: v, onChange: setV, showValue: on(s.showValue), formatValue: (n) => `${n}%`, step: Number(s.step) })
    )
  );
}

function RangeSliderPreview(s) {
  const [v, setV] = useState([120, 340]);
  return h(
    'div',
    { style: { width: 360 } },
    h(
      FormField,
      { label: 'Price', group: true, disabled: on(s.disabled) },
      h(RangeSlider, {
        value: v,
        onChange: setV,
        min: 0,
        max: 500,
        step: 10,
        minGap: Number(s.minGap),
        showValue: on(s.showValue),
        formatValue: (n) => `$${n}`,
      })
    )
  );
}

function FileUploadPreview(s) {
  const [items, setItems] = useState([
    { id: 'seed-1', name: 'quarterly-report.xlsx', size: 482000, status: 'done' },
    { id: 'seed-2', name: 'customers.csv', size: 9100000, status: 'uploading', progress: 62 },
  ]);
  return h(
    'div',
    { style: { width: 420 } },
    h(
      FormField,
      { label: 'Attachments', disabled: on(s.disabled), error: on(s.invalid) ? 'Attach at least one file.' : undefined },
      h(FileUpload, {
        value: items,
        onChange: setItems,
        accept: '.csv,.xlsx',
        maxSize: 10 * 1024 * 1024,
        maxFiles: 5,
        multiple: on(s.multiple),
      })
    )
  );
}

function ToggleGroupPreview(s) {
  const [one, setOne] = useState('grid');
  const [many, setMany] = useState(['bold']);
  const multiple = s.type === 'multiple';
  const options = on(s.iconOnly)
    ? [
        { value: 'a', icon: h(IconBolt, { size: 14 }), ariaLabel: 'Fast' },
        { value: 'b', icon: h(IconBolt, { size: 14 }), ariaLabel: 'Faster' },
        { value: 'c', icon: h(IconBolt, { size: 14 }), ariaLabel: 'Fastest', disabled: on(s.disabledOne) },
      ]
    : multiple
      ? [{ value: 'bold', label: 'Bold' }, { value: 'italic', label: 'Italic' }, { value: 'under', label: 'Underline' }]
      : [{ value: 'list', label: 'List' }, { value: 'grid', label: 'Grid' }, { value: 'board', label: 'Board' }];
  return h(ToggleGroup, {
    ariaLabel: 'View',
    options,
    type: s.type,
    tone: s.tone,
    size: s.size,
    stretch: on(s.stretch),
    value: on(s.iconOnly) ? undefined : multiple ? many : one,
    onChange: on(s.iconOnly) ? undefined : multiple ? setMany : setOne,
    defaultValue: on(s.iconOnly) ? 'a' : undefined,
  });
}

function ChipPreview(s) {
  const [sel, setSel] = useState(true);
  const [gone, setGone] = useState(false);
  if (gone) return h('button', { type: 'button', onClick: () => setGone(false), style: { all: 'unset', cursor: 'pointer', color: 'var(--lynn-color-blue)', textDecoration: 'underline', fontSize: 13 } }, 'Restore chip');
  const mode = s.mode;
  return h(
    Chip,
    {
      tone: s.tone,
      size: s.size,
      disabled: on(s.disabled),
      invalid: on(s.invalid),
      icon: on(s.icon) ? h(IconBolt, { size: 12 }) : undefined,
      selected: mode === 'toggle' || mode === 'both' ? sel : undefined,
      onSelectedChange: mode === 'toggle' || mode === 'both' ? setSel : undefined,
      onRemove: mode === 'removable' || mode === 'both' ? () => setGone(true) : undefined,
    },
    'Priority: high'
  );
}

const FILTERS = [
  { value: 'open', label: 'Open' },
  { value: 'mine', label: 'Assigned to me' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'bug', label: 'Bug' },
  { value: 'feature', label: 'Feature' },
  { value: 'docs', label: 'Docs' },
];

function ChipGroupPreview(s) {
  const [sel, setSel] = useState(['open']);
  const [items, setItems] = useState(FILTERS);
  const removable = on(s.removable);
  return h(
    'div',
    { style: { width: 380 } },
    h(ChipGroup, {
      ariaLabel: 'Filters',
      items,
      selectionMode: s.selectionMode,
      value: sel,
      onChange: setSel,
      tone: s.tone,
      maxVisible: on(s.collapse) ? 4 : undefined,
      onRemove: removable ? (v) => setItems((list) => list.filter((i) => i.value !== v)) : undefined,
      onClearAll: removable ? () => setItems([]) : undefined,
    })
  );
}

function LabelPreview(s) {
  return h(
    'div',
    { style: { display: 'grid', gap: 6 } },
    h(Label, { htmlFor: 'lbl-demo', required: on(s.required), optional: on(s.optional) && !on(s.required), disabled: on(s.disabled) }, 'Display name'),
    h('input', {
      id: 'lbl-demo',
      className: 'lynn-control lynn-control-native',
      style: { width: 240, border: '1px solid var(--lynn-color-border)', borderRadius: 8, background: 'var(--lynn-color-surface)', color: 'var(--lynn-color-text)' },
      placeholder: 'Type here',
      disabled: on(s.disabled),
    })
  );
}

/* ---------- entries ---------- */

export const GROUPS_INPUTS = [
  {
    id: 'inputs',
    label: 'Inputs',
    entries: [
      {
        id: 'label',
        name: 'Label',
        description: 'The text label for a form control, with required and optional markers.',
        usage: 'pair it with a control through `htmlFor`, or let `FormField` do it; use `as="span"` for a group’s legend.',
        dont: 'rely on the asterisk alone for required: it is aria-hidden, the visually hidden "(required)" carries the meaning.',
        groups: [bool('Required', 'required'), bool('Optional', 'optional'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { required: 'off', optional: 'off', disabled: 'off' },
        Preview: LabelPreview,
        el: (s) => ({ t: 'Label', p: { htmlFor: 'name', required: on(s.required) || undefined, optional: on(s.optional) || undefined }, c: 'Display name' }),
      },
      {
        id: 'form-field',
        name: 'FormField',
        description: 'Label, control, help text and error message as one wired unit. Works with every input here.',
        usage: 'wrap one control per FormField; pass `group` for radios, checkboxes, chips and range sliders.',
        dont: 'pass `error=""` to mean valid, or give the inner control its own label or error: the FormField owns both.',
        groups: [bool('Help', 'help', 'None', 'Shown'), bool('Error', 'error', 'None', 'Shown'), bool('Required', 'required'), bool('Optional', 'optional'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { help: 'on', error: 'off', required: 'on', optional: 'off', disabled: 'off' },
        Preview: FormFieldPreview,
        reactImports: ['useState'],
        hook: `${REGIONS_CODE}\nconst [region, setRegion] = useState('eu-west');`,
        imports: ['Select'],
        el: (s) => ({
          t: 'FormField',
          p: { label: 'Region', help: on(s.help) ? 'Where your data is stored.' : undefined, error: on(s.error) ? 'Pick a region to continue.' : undefined, required: on(s.required) || undefined, disabled: on(s.disabled) || undefined },
          c: { t: 'Select', p: { options: raw('regions', []), value: raw('region', null), onChange: raw('setRegion', null) } },
        }),
      },
      {
        id: 'checkbox',
        name: 'Checkbox',
        description: 'A real checkbox input, restyled, with a mixed state for "select all" parents.',
        usage: '`onChange` receives the new boolean; inside a `CheckboxGroup` give it a `value` and leave `checked` off.',
        dont: 'treat `indeterminate` as the submitted value (it is display only), or use a Checkbox for a setting that applies instantly: that is a `Switch`.',
        groups: [bool('Description', 'description', 'None', 'Shown'), bool('Mixed', 'indeterminate', 'Off', 'Indeterminate'), bool('Invalid', 'invalid'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { description: 'off', indeterminate: 'off', invalid: 'off', disabled: 'off' },
        Preview: CheckboxPreview,
        reactImports: ['useState'],
        hook: 'const [checked, setChecked] = useState(true);',
        el: (s) => ({ t: 'Checkbox', p: { checked: raw('checked', true), onChange: raw('setChecked', null), label: 'Email me about releases', description: on(s.description) ? 'About once a month.' : undefined, indeterminate: on(s.indeterminate) || undefined, invalid: on(s.invalid) || undefined, disabled: on(s.disabled) || undefined } }),
      },
      {
        id: 'checkbox-group',
        name: 'CheckboxGroup',
        description: 'Several Checkboxes sharing one array value, named as a group.',
        usage: 'give each child a `value`; the group owns the array. A "select all" parent sits outside the group.',
        dont: 'hand children `checked` or `onChange` inside a group (ignored), or use it for a single yes/no.',
        groups: [{ label: 'Orientation', prop: 'orientation', options: opts('vertical', 'horizontal') }, bool('Error', 'error', 'None', 'Shown'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { orientation: 'vertical', error: 'off', disabled: 'off' },
        Preview: CheckboxGroupPreview,
        reactImports: ['useState'],
        hook: "const [channels, setChannels] = useState(['email']);",
        imports: ['Checkbox', 'FormField'],
        el: (s) => ({
          t: 'CheckboxGroup',
          p: { value: raw('channels', []), onChange: raw('setChannels', null), orientation: s.orientation },
          c: [{ t: 'Checkbox', p: { value: 'email', label: 'Email' } }, { t: 'Checkbox', p: { value: 'sms', label: 'SMS' } }, { t: 'Checkbox', p: { value: 'push', label: 'Push' } }],
        }),
      },
      {
        id: 'radio',
        name: 'Radio',
        description: 'A real radio input, restyled. The browser provides arrow-key roving.',
        usage: 'use it inside a `RadioGroup`, which supplies the name, selection and keyboard behavior.',
        dont: 'use a lone Radio, or a radio set that can also be "none" without an explicit None option.',
        groups: [bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { disabled: 'off' },
        Preview: RadioPreview,
        reactImports: ['useState'],
        hook: "const [plan, setPlan] = useState('a');",
        imports: ['RadioGroup'],
        el: () => ({ t: 'Radio', p: { value: 'a', label: 'Standard', description: 'Included' } }),
      },
      {
        id: 'radio-group',
        name: 'RadioGroup',
        description: 'A set of Radios where exactly one is selected, as `role="radiogroup"`.',
        usage: 'preselect a value: a radio group has no cleared state the user can get back to.',
        dont: 'hand children their own `checked`, or use it for more than about six options (use `Select`).',
        groups: [{ label: 'Orientation', prop: 'orientation', options: opts('vertical', 'horizontal') }, bool('Error', 'error', 'None', 'Shown'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { orientation: 'vertical', error: 'off', disabled: 'off' },
        Preview: RadioGroupPreview,
        reactImports: ['useState'],
        hook: "const [plan, setPlan] = useState('pro');",
        imports: ['Radio', 'FormField'],
        el: (s) => ({
          t: 'RadioGroup',
          p: { value: raw('plan', 'pro'), onChange: raw('setPlan', null), orientation: s.orientation },
          c: [{ t: 'Radio', p: { value: 'free', label: 'Free' } }, { t: 'Radio', p: { value: 'pro', label: 'Pro' } }, { t: 'Radio', p: { value: 'team', label: 'Team' } }],
        }),
      },
      {
        id: 'select',
        name: 'Select',
        description: 'Single or multiple choice from a list. ARIA select-only combobox, optional search.',
        usage: 'use it for more than about six known options; use `Autocomplete` when free text is also valid.',
        dont: 'place it in a short `overflow: hidden` container, the popup is absolutely positioned and will be clipped.',
        groups: [bool('Multiple', 'multiple', 'Single', 'Multiple'), bool('Search', 'searchable', 'Off', 'Searchable'), bool('Invalid', 'invalid'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { multiple: 'off', searchable: 'off', invalid: 'off', disabled: 'off' },
        Preview: SelectPreview,
        reactImports: ['useState'],
        hook: `${REGIONS_CODE}\nconst [region, setRegion] = useState('eu-west');`,
        el: (s) => ({ t: 'Select', p: { options: raw('regions', []), value: raw('region', null), onChange: raw('setRegion', null), multiple: on(s.multiple) || undefined, searchable: on(s.searchable) || undefined, placeholder: 'Choose a region' } }),
      },
      {
        id: 'autocomplete',
        name: 'Autocomplete',
        description: 'A text input that suggests matches. Free text is valid; a suggestion fills it in.',
        usage: 'for async search pass `filter={false}`, set `options` from `onChange`, and set `loading`.',
        dont: 'use it when only listed values are valid (that is `Select` with `searchable`).',
        groups: [bool('Open on focus', 'openOnFocus'), bool('Loading', 'loading'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { openOnFocus: 'off', loading: 'off', disabled: 'off' },
        Preview: AutocompletePreview,
        reactImports: ['useState'],
        hook: "const cities = [{ value: 'berlin', label: 'Berlin' }, { value: 'boston', label: 'Boston' }];\nconst [city, setCity] = useState('');",
        el: (s) => ({ t: 'Autocomplete', p: { options: raw('cities', []), value: raw('city', ''), onChange: raw('setCity', null), openOnFocus: on(s.openOnFocus) || undefined, loading: on(s.loading) || undefined, placeholder: 'Start typing' } }),
      },
      {
        id: 'textarea',
        name: 'Textarea',
        description: 'A multi-line field with an optional character counter and autosize.',
        usage: 'pair `maxLength` with `counter` so the limit is visible; `autosize` grows until `maxRows`.',
        dont: 'set `maxLength` without `counter` (characters vanish silently), or combine `autosize` with `resizable`.',
        groups: [bool('Autosize', 'autosize'), bool('Counter', 'counter'), bool('Resizable', 'resizable'), bool('Invalid', 'invalid'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { autosize: 'off', counter: 'off', resizable: 'off', invalid: 'off', disabled: 'off' },
        Preview: TextareaPreview,
        reactImports: ['useState'],
        hook: "const [notes, setNotes] = useState('');",
        el: (s) => ({ t: 'Textarea', p: { value: raw('notes', ''), onChange: raw('setNotes', null), autosize: on(s.autosize) || undefined, counter: on(s.counter) || undefined, maxLength: on(s.counter) ? 120 : undefined, resizable: on(s.resizable) || undefined } }),
      },
      {
        id: 'number-field',
        name: 'NumberField',
        description: 'A number input with minus and plus steppers, clamped to min and max.',
        usage: 'arrows step, Shift or PageUp/PageDown step by 10, Home and End jump to the limits; the value commits on blur or Enter.',
        dont: 'use it for ids, phone or card numbers (those are text).',
        groups: [{ label: 'Step', prop: 'step', options: [{ value: '1', label: '1' }, { value: '0.5', label: '0.5' }, { value: '5', label: '5' }] }, bool('Unit', 'unit', 'None', 'Seats'), bool('Steppers', 'hideSteppers', 'Shown', 'Hidden'), bool('Invalid', 'invalid'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { step: '1', unit: 'off', hideSteppers: 'off', invalid: 'off', disabled: 'off' },
        Preview: NumberFieldPreview,
        reactImports: ['useState'],
        hook: 'const [seats, setSeats] = useState(4);',
        el: (s) => ({ t: 'NumberField', p: { value: raw('seats', 4), onChange: raw('setSeats', null), min: 1, max: 50, step: Number(s.step) === 1 ? undefined : Number(s.step), unit: on(s.unit) ? 'seats' : undefined, hideSteppers: on(s.hideSteppers) || undefined } }),
      },
      {
        id: 'slider',
        name: 'Slider',
        description: 'A single-value slider on a native range input with Lynn track and thumb.',
        usage: 'give `formatValue` whenever the bare number is not the whole meaning; it also feeds `aria-valuetext`.',
        dont: 'use it where people need an exact number (use `NumberField`) or for fewer than about four choices.',
        groups: [{ label: 'Step', prop: 'step', options: [{ value: '1', label: '1' }, { value: '10', label: '10' }, { value: '25', label: '25' }] }, bool('Value', 'showValue', 'Hidden', 'Shown'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { step: '1', showValue: 'on', disabled: 'off' },
        Preview: SliderPreview,
        reactImports: ['useState'],
        hook: 'const [volume, setVolume] = useState(40);',
        el: (s) => ({ t: 'Slider', p: { value: raw('volume', 40), onChange: raw('setVolume', null), showValue: on(s.showValue) || undefined, step: Number(s.step) === 1 ? undefined : Number(s.step), formatValue: raw('(n) => `${n}%`', null) } }),
      },
      {
        id: 'range-slider',
        name: 'RangeSlider',
        description: 'A two-thumb slider for a range. Each thumb is a real slider with full keyboard support.',
        usage: 'wrap it in `<FormField group>` so the pair is named once; `minGap` keeps the thumbs apart.',
        dont: 'use it when only one end matters (use `Slider`).',
        groups: [{ label: 'Min gap', prop: 'minGap', options: [{ value: '0', label: '0' }, { value: '50', label: '50' }, { value: '100', label: '100' }] }, bool('Value', 'showValue', 'Hidden', 'Shown'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { minGap: '0', showValue: 'on', disabled: 'off' },
        Preview: RangeSliderPreview,
        reactImports: ['useState'],
        hook: 'const [price, setPrice] = useState([120, 340]);',
        el: (s) => ({ t: 'RangeSlider', p: { value: raw('price', [120, 340]), onChange: raw('setPrice', null), min: 0, max: 500, step: 10, minGap: Number(s.minGap) || undefined, showValue: on(s.showValue) || undefined, formatValue: raw('(n) => `$${n}`', null) } }),
      },
      {
        id: 'file-upload',
        name: 'FileUpload',
        description: 'Drag and drop target with a validated file list: progress, done and error rows, retry and remove.',
        usage: 'it uploads nothing: start requests from `onFilesAccepted`, and feed `value` back with `status` and `progress`.',
        dont: 'rely on `accept` for security, it only filters the picker and the client check; validate on the server too.',
        groups: [bool('Multiple', 'multiple', 'Single', 'Multiple'), bool('Invalid', 'invalid'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { multiple: 'on', invalid: 'off', disabled: 'off' },
        Preview: FileUploadPreview,
        reactImports: ['useState'],
        hook: 'const [files, setFiles] = useState([]);',
        el: (s) => ({ t: 'FileUpload', p: { value: raw('files', []), onChange: raw('setFiles', null), accept: '.csv,.xlsx', maxSize: 10485760, maxFiles: 5, multiple: on(s.multiple) ? undefined : false, onFilesAccepted: raw('(files) => upload(files)', null) } }),
      },
      {
        id: 'toggle-group',
        name: 'ToggleGroup',
        description: 'Segmented control (one selected) or row of toggles (many). Also covers Agentic SegmentedToggle.',
        usage: 'icon-only options need an `ariaLabel` each; `single` is a radio group, `multiple` is `aria-pressed` buttons.',
        dont: 'switch panels of content with it (that is `Tabs`), or give it more than about five options.',
        groups: [{ label: 'Type', prop: 'type', options: opts('single', 'multiple') }, { label: 'Size', prop: 'size', options: opts('sm', 'md') }, toneGroup(), bool('Stretch', 'stretch', 'Intrinsic', 'Full width'), bool('Icons only', 'iconOnly'), bool('Last disabled', 'disabledOne')],
        defaults: { type: 'single', size: 'md', tone: 'blue', stretch: 'off', iconOnly: 'off', disabledOne: 'off' },
        Preview: ToggleGroupPreview,
        reactImports: ['useState'],
        hook: "const [view, setView] = useState('grid');",
        el: (s) => ({ t: 'ToggleGroup', p: { ariaLabel: 'View', options: raw("[{ value: 'list', label: 'List' }, { value: 'grid', label: 'Grid' }]", []), type: s.type === 'single' ? undefined : s.type, tone: s.tone === 'blue' ? undefined : s.tone, size: s.size === 'md' ? undefined : s.size, stretch: on(s.stretch) || undefined, value: raw('view', null), onChange: raw('setView', null) } }),
      },
      {
        id: 'chip',
        name: 'Chip',
        description: 'A compact token: static tag, selectable filter, removable value, or both.',
        usage: '`onSelectedChange` makes it a toggle (with a check), `onRemove` adds a named x button.',
        dont: 'use it as a primary action (`Button`) or for status (`Badge`).',
        groups: [{ label: 'Mode', prop: 'mode', options: opts('static', 'toggle', 'removable', 'both') }, { label: 'Size', prop: 'size', options: opts('sm', 'md') }, toneGroup(), bool('Icon', 'icon', 'None', 'With icon'), bool('Invalid', 'invalid'), bool('State', 'disabled', 'Enabled', 'Disabled')],
        defaults: { mode: 'toggle', size: 'md', tone: 'blue', icon: 'off', invalid: 'off', disabled: 'off' },
        Preview: ChipPreview,
        reactImports: ['useState'],
        hook: 'const [on, setOn] = useState(true);',
        el: (s) => ({ t: 'Chip', p: { tone: s.tone === 'blue' ? undefined : s.tone, size: s.size === 'md' ? undefined : s.size, selected: s.mode === 'toggle' || s.mode === 'both' ? raw('on', true) : undefined, onSelectedChange: s.mode === 'toggle' || s.mode === 'both' ? raw('setOn', null) : undefined, onRemove: s.mode === 'removable' || s.mode === 'both' ? raw('() => remove()', null) : undefined }, c: 'Priority: high' }),
      },
      {
        id: 'chip-group',
        name: 'ChipGroup',
        description: 'A wrapping set of Chips with selection, removal, overflow and focus hand-off after a removal.',
        usage: 'filters are `selectionMode="multiple"`; tags and recipients are `onRemove` (plus `onClearAll`).',
        dont: 'remove from `items` without also dropping the value from `value`, it stays selected in the data.',
        groups: [{ label: 'Selection', prop: 'selectionMode', options: opts('none', 'single', 'multiple') }, toneGroup(), bool('Removable', 'removable'), bool('Collapse', 'collapse', 'All', 'First 4')],
        defaults: { selectionMode: 'multiple', tone: 'blue', removable: 'off', collapse: 'off' },
        Preview: ChipGroupPreview,
        reactImports: ['useState'],
        hook: "const items = [{ value: 'open', label: 'Open' }, { value: 'bug', label: 'Bug' }];\nconst [filters, setFilters] = useState(['open']);",
        el: (s) => ({ t: 'ChipGroup', p: { ariaLabel: 'Filters', items: raw('items', []), selectionMode: s.selectionMode === 'none' ? undefined : s.selectionMode, value: raw('filters', []), onChange: raw('setFilters', null), maxVisible: on(s.collapse) ? 4 : undefined } }),
      },
    ],
  },
];
