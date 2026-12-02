import { useState } from 'react';
import { PersonaTabs } from 'lynn-ui';

const personas = [
  { id: 'agent', label: 'Agent' },
  { id: 'supervisor', label: 'Supervisor' },
  { id: 'wfm', label: 'Workforce manager' },
  { id: 'qa', label: 'Quality analyst' },
  { id: 'exec', label: 'Executive' },
];

export function Canonical() {
  const [v, setV] = useState('supervisor');
  return (
    <div style={{ width: 600 }}>
      <PersonaTabs personas={personas} value={v} onChange={setV} />
    </div>
  );
}

export function WithDisabled() {
  const [v, setV] = useState('agent');
  return (
    <div style={{ width: 600 }}>
      <PersonaTabs
        personas={[
          { id: 'agent', label: 'Agent' },
          { id: 'supervisor', label: 'Supervisor' },
          { id: 'admin', label: 'Administrator', disabled: true },
        ]}
        value={v}
        onChange={setV}
      />
    </div>
  );
}

export function FirstSelected() {
  const [v, setV] = useState('agent');
  return (
    <div style={{ width: 600 }}>
      <PersonaTabs personas={personas.slice(0, 3)} value={v} onChange={setV} />
    </div>
  );
}
