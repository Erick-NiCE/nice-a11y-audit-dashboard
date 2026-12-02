import { useState } from 'react';
import { RangeSlider, FormField } from 'lynn-ui';

export function Canonical() {
  const [r, setR] = useState<[number, number]>([120, 340]);
  return (
    <div style={{ width: 340 }}>
      <FormField group label="Handle time (seconds)">
        <RangeSlider value={r} onChange={setR} min={0} max={600} step={10} showValue />
      </FormField>
    </div>
  );
}

export function Formatted() {
  const [r, setR] = useState<[number, number]>([9, 17]);
  return (
    <div style={{ width: 340 }}>
      <FormField group label="Shift hours">
        <RangeSlider value={r} onChange={setR} min={0} max={24} minGap={1}
          showValue formatValue={(n) => `${String(n).padStart(2, '0')}:00`} />
      </FormField>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ width: 340 }}>
      <RangeSlider value={[20, 70]} min={0} max={100} disabled showValue ariaLabel="Score range" />
    </div>
  );
}
