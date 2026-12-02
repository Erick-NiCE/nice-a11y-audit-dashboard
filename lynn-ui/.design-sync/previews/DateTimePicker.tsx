import { useState } from 'react';
import { DateTimePicker } from 'lynn-ui';

export function Filled() {
  const [v, setV] = useState<string | null>('2026-12-02T09:30');
  return <DateTimePicker label="Shift starts at" value={v ?? undefined} onChange={setV} />;
}

export function WithTimeZone() {
  const [v, setV] = useState<string | null>('2026-12-09T14:00');
  return <DateTimePicker label="Webinar starts at" value={v ?? undefined} onChange={setV} timeZone="America/New_York" step={30} help="Attendees see this in their own zone." />;
}

export function Empty() {
  const [v, setV] = useState<string | null>(null);
  return <DateTimePicker label="Schedule callback" value={v ?? undefined} onChange={setV} required />;
}

export function States() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <DateTimePicker label="Invalid start" defaultValue="2026-11-01T08:00" error="Start must be in the future." />
      <DateTimePicker label="Locked start" defaultValue="2026-12-02T09:00" disabled hour12 />
    </div>
  );
}
