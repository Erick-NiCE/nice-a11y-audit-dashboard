import { useState } from 'react';
import { FormField, Autocomplete, Select, Textarea, RadioGroup, Radio } from 'lynn-ui';

export function WithHelp() {
  const [v, setV] = useState('Priority callbacks');
  return (
    <div style={{ width: 340 }}>
      <FormField label="Queue name" help="Shown to agents in the softphone." required>
        <Autocomplete options={[]} value={v} onChange={setV} />
      </FormField>
    </div>
  );
}

export function WithError() {
  const [v, setV] = useState('ab');
  return (
    <div style={{ width: 340 }}>
      <FormField label="Display name" error="Use at least 3 characters.">
        <Autocomplete options={[]} value={v} onChange={setV} />
      </FormField>
    </div>
  );
}

export function Optional() {
  const [v, setV] = useState('');
  return (
    <div style={{ width: 340 }}>
      <FormField label="Internal note" optional>
        <Textarea value={v} onChange={setV} rows={3} />
      </FormField>
    </div>
  );
}

export function Group() {
  const [v, setV] = useState('standard');
  return (
    <div style={{ width: 340 }}>
      <FormField group label="Routing strategy" help="Can be changed per shift.">
        <RadioGroup value={v} onChange={setV}>
          <Radio value="standard" label="Longest idle" />
          <Radio value="skill" label="Skill based" />
        </RadioGroup>
      </FormField>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ width: 340 }}>
      <FormField label="Region" disabled>
        <Select options={[{ value: 'na', label: 'North America' }]} value="na" />
      </FormField>
    </div>
  );
}
