import { useState } from 'react';
import { Select, FormField } from 'lynn-ui';

const regions = [
  { value: 'na', label: 'North America' },
  { value: 'emea', label: 'Europe and Middle East' },
  { value: 'apac', label: 'Asia Pacific' },
  { value: 'latam', label: 'Latin America', description: 'Spanish and Portuguese queues' },
  { value: 'sunset', label: 'Legacy region', disabled: true },
];

export function Canonical() {
  const [v, setV] = useState<string>('emea');
  return (
    <div style={{ width: 300 }}>
      <FormField label="Region">
        <Select options={regions} value={v} onChange={(x) => setV(x as string)} />
      </FormField>
    </div>
  );
}

export function Placeholder() {
  const [v, setV] = useState<string>('');
  return (
    <div style={{ width: 300 }}>
      <Select options={regions} value={v} onChange={(x) => setV(x as string)} placeholder="Choose a region" ariaLabel="Region" />
    </div>
  );
}

export function Multiple() {
  const [v, setV] = useState<string[]>(['na', 'apac']);
  return (
    <div style={{ width: 300 }}>
      <FormField label="Regions in scope">
        <Select multiple options={regions} value={v} onChange={(x) => setV(x as string[])} />
      </FormField>
    </div>
  );
}

export function Invalid() {
  return (
    <div style={{ width: 300 }}>
      <FormField label="Region" error="Region is required.">
        <Select options={regions} value="" placeholder="Choose a region" />
      </FormField>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ width: 300 }}>
      <Select options={regions} value="na" disabled ariaLabel="Region" />
    </div>
  );
}
