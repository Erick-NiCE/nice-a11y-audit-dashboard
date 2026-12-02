import { useState } from 'react';
import { Textarea, FormField } from 'lynn-ui';

export function Canonical() {
  const [v, setV] = useState('Customer reported the callback never arrived. Requeued at high priority.');
  return (
    <div style={{ width: 380 }}>
      <FormField label="Case note">
        <Textarea value={v} onChange={setV} rows={4} />
      </FormField>
    </div>
  );
}

export function Counter() {
  const [v, setV] = useState('Escalating to tier 2 for billing review.');
  return (
    <div style={{ width: 380 }}>
      <FormField label="Escalation reason" help="Visible to the receiving team.">
        <Textarea value={v} onChange={setV} rows={3} counter maxLength={200} />
      </FormField>
    </div>
  );
}

export function Autosize() {
  const [v, setV] = useState('Line one of the summary.\nLine two grows the box.\nLine three keeps growing it.');
  return (
    <div style={{ width: 380 }}>
      <Textarea value={v} onChange={setV} rows={2} autosize maxRows={6} />
    </div>
  );
}

export function Invalid() {
  const [v, setV] = useState('');
  return (
    <div style={{ width: 380 }}>
      <FormField label="Resolution summary" error="Add a summary before closing the case.">
        <Textarea value={v} onChange={setV} rows={3} />
      </FormField>
    </div>
  );
}
