import { useState } from 'react';
import { Autocomplete, FormField } from 'lynn-ui';

const queues = [
  { value: 'billing', label: 'Billing support' },
  { value: 'billing-esc', label: 'Billing escalations' },
  { value: 'tech', label: 'Technical support' },
  { value: 'retention', label: 'Retention', description: 'Cancellations and win-back' },
];

export function Canonical() {
  const [v, setV] = useState('Bill');
  return (
    <div style={{ width: 320 }}>
      <FormField label="Route to queue" help="Type to see matching queues.">
        <Autocomplete options={queues} value={v} onChange={setV} placeholder="Search queues" />
      </FormField>
    </div>
  );
}

export function Empty() {
  const [v, setV] = useState('');
  return (
    <div style={{ width: 320 }}>
      <Autocomplete options={queues} value={v} onChange={setV} placeholder="Search queues" ariaLabel="Queue" />
    </div>
  );
}

export function Invalid() {
  const [v, setV] = useState('Biling');
  return (
    <div style={{ width: 320 }}>
      <FormField label="Route to queue" error="No queue matches that name.">
        <Autocomplete options={queues} value={v} onChange={setV} />
      </FormField>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ width: 320 }}>
      <Autocomplete options={queues} value="Retention" disabled ariaLabel="Queue" />
    </div>
  );
}
