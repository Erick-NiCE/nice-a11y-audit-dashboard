import { useState } from 'react';
import { Slider, FormField } from 'lynn-ui';

export function Canonical() {
  const [v, setV] = useState(60);
  return (
    <div style={{ width: 320 }}>
      <FormField label="Softphone volume">
        <Slider value={v} onChange={setV} showValue formatValue={(n) => `${n}%`} />
      </FormField>
    </div>
  );
}

export function Stepped() {
  const [v, setV] = useState(3);
  return (
    <div style={{ width: 320 }}>
      <FormField label="Concurrent chats">
        <Slider value={v} onChange={setV} min={1} max={8} step={1} showValue formatValue={(n) => `${n} of 8`} />
      </FormField>
    </div>
  );
}

export function Extremes() {
  return (
    <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Slider value={0} min={0} max={100} showValue ariaLabel="Minimum" />
      <Slider value={100} min={0} max={100} showValue ariaLabel="Maximum" />
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ width: 320 }}>
      <Slider value={40} disabled showValue ariaLabel="Locked" formatValue={(n) => `${n}%`} />
    </div>
  );
}
