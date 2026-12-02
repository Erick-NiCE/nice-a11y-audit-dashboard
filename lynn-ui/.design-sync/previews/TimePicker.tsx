import { useState } from 'react';
import { TimePicker } from 'lynn-ui';

export function Filled() {
  const [v, setV] = useState<string | null>('09:30');
  return <TimePicker label="Shift start" value={v ?? undefined} onChange={setV} />;
}

export function TwelveHour() {
  const [v, setV] = useState<string | null>('17:45');
  return <TimePicker label="Callback time" value={v ?? undefined} onChange={setV} hour12 step={15} help="Business hours only." min="08:00" max="18:00" />;
}

export function Empty() {
  const [v, setV] = useState<string | null>(null);
  return <TimePicker label="Break at" value={v ?? undefined} onChange={setV} placeholder="Pick a time" required />;
}

export function States() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <TimePicker label="Invalid time" defaultValue="23:30" error="Outside staffed hours." />
      <TimePicker label="Locked time" defaultValue="12:00" disabled />
    </div>
  );
}
