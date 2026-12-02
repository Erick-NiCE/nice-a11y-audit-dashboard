import { useState } from 'react';
import { NumberField, FormField } from 'lynn-ui';

export function Canonical() {
  const [n, setN] = useState<number | null>(12);
  return (
    <div style={{ width: 240 }}>
      <FormField label="Seats" help="Between 1 and 50.">
        <NumberField value={n ?? undefined} onChange={setN} min={1} max={50} />
      </FormField>
    </div>
  );
}

export function WithUnit() {
  const [n, setN] = useState<number | null>(30);
  return (
    <div style={{ width: 240 }}>
      <FormField label="After-call work">
        <NumberField value={n ?? undefined} onChange={setN} min={0} max={300} step={5} unit="sec" />
      </FormField>
    </div>
  );
}

export function Precision() {
  const [n, setN] = useState<number | null>(99.5);
  return (
    <div style={{ width: 240 }}>
      <FormField label="SLA target">
        <NumberField value={n ?? undefined} onChange={setN} min={0} max={100} step={0.1} unit="%" />
      </FormField>
    </div>
  );
}

export function Invalid() {
  return (
    <div style={{ width: 240 }}>
      <FormField label="Seats" error="Plan allows at most 50 seats.">
        <NumberField value={72} max={50} />
      </FormField>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ width: 240 }}>
      <NumberField value={8} disabled ariaLabel="Seats" />
    </div>
  );
}
