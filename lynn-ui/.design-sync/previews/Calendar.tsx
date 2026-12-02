import { useState } from 'react';
import { Calendar } from 'lynn-ui';

export function Single() {
  const [value, setValue] = useState<string | null>('2026-12-02');
  return <Calendar value={value ?? undefined} onChange={setValue} aria-label="Shift start date" showToday />;
}

export function Range() {
  const [range, setRange] = useState({ start: '2026-12-07', end: '2026-12-13' } as any);
  return <Calendar mode="range" range={range} onRangeChange={setRange} aria-label="Reporting period" />;
}

export function WithBlockedDays() {
  return (
    <Calendar
      defaultValue="2026-12-16"
      min="2026-12-01"
      max="2026-12-31"
      isDateDisabled={(d) => { const day = new Date(d + 'T00:00:00Z').getUTCDay(); return day === 0 || day === 6; }}
      aria-label="Schedule a callback (weekdays only)"
    />
  );
}

export function TwoMonthRange() {
  const [range, setRange] = useState({ start: '2026-12-21', end: '2027-01-08' } as any);
  return <Calendar mode="range" months={2} range={range} onRangeChange={setRange} yearNav aria-label="Holiday coverage window" />;
}
