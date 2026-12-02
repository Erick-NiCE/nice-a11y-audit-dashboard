import { useState } from 'react';
import { ToggleGroup } from 'lynn-ui';

const views = [
  { value: 'list', label: 'List' },
  { value: 'grid', label: 'Grid' },
  { value: 'board', label: 'Board' },
];

export function Single() {
  const [v, setV] = useState<string>('grid');
  return <ToggleGroup ariaLabel="View" options={views} value={v} onChange={(x) => setV(x as string)} />;
}

export function Multiple() {
  const [v, setV] = useState<string[]>(['bold']);
  return (
    <ToggleGroup type="multiple" ariaLabel="Format" tone="indigo" value={v} onChange={(x) => setV(x as string[])}
      options={[{ value: 'bold', label: 'Bold' }, { value: 'italic', label: 'Italic' }, { value: 'code', label: 'Code' }]} />
  );
}

export function Small() {
  const [v, setV] = useState<string>('week');
  return (
    <ToggleGroup size="sm" tone="emerald" ariaLabel="Range" value={v} onChange={(x) => setV(x as string)}
      options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
  );
}

export function Stretch() {
  const [v, setV] = useState<string>('list');
  return (
    <div style={{ width: 360 }}>
      <ToggleGroup stretch ariaLabel="View" options={views} value={v} onChange={(x) => setV(x as string)} />
    </div>
  );
}

export function Disabled() {
  return <ToggleGroup disabled ariaLabel="View" options={views} value="list" />;
}
