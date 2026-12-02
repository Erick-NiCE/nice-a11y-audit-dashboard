import { useState } from 'react';
import { DateRangePicker } from 'lynn-ui';

export function Filled() {
  const [v, setV] = useState({ start: '2026-11-01', end: '2026-11-30' } as any);
  return <DateRangePicker label="Reporting period" value={v} onChange={setV} help="Compliance scores are averaged over this span." />;
}

export function WithPresets() {
  const [v, setV] = useState({ start: '2026-11-25', end: '2026-12-02' } as any);
  return (
    <DateRangePicker
      label="Audit window"
      value={v}
      onChange={setV}
      presets={[
        { label: 'Last 7 days', range: { start: '2026-11-25', end: '2026-12-02' } },
        { label: 'Last 30 days', range: { start: '2026-11-02', end: '2026-12-02' } },
      ]}
    />
  );
}

export function Empty() {
  const [v, setV] = useState({ start: null, end: null } as any);
  return <DateRangePicker label="Coverage dates" value={v} onChange={setV} required />;
}

export function States() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <DateRangePicker label="Invalid range" defaultValue={{ start: '2026-12-02', end: '2026-12-10' }} error="Range exceeds 90 days." />
      <DateRangePicker label="Locked range" defaultValue={{ start: '2026-10-01', end: '2026-10-31' }} disabled />
    </div>
  );
}
