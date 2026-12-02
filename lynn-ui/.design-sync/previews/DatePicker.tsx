import { useState } from 'react';
import { DatePicker, Calendar } from 'lynn-ui';

export function Filled() {
  const [v, setV] = useState<string | null>('2026-12-02');
  return <DatePicker label="Report date" value={v ?? undefined} onChange={setV} help="Interactions on this day are included." />;
}

export function Empty() {
  const [v, setV] = useState<string | null>(null);
  return <DatePicker label="Callback date" value={v ?? undefined} onChange={setV} placeholder="Pick a day" required />;
}

export function States() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <DatePicker label="Invalid date" value="2026-12-02" error="Date must be within the retention window." />
      <DatePicker label="Locked date" value="2026-11-30" disabled />
    </div>
  );
}

export function WithCalendarOpenLook() {
  // DatePicker has no open prop, so the popup content is shown with the real Calendar.
  const [v, setV] = useState<string | null>('2026-12-09');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <DatePicker label="Start date" value={v ?? undefined} onChange={setV} />
      <Calendar value={v ?? undefined} onChange={setV} aria-label="Start date calendar" />
    </div>
  );
}
