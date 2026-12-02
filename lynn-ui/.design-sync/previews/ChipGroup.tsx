import { useState } from 'react';
import { ChipGroup } from 'lynn-ui';

const filters = [
  { value: 'voice', label: 'Voice' },
  { value: 'chat', label: 'Chat' },
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'social', label: 'Social' },
];

export function MultiSelect() {
  const [v, setV] = useState<string[]>(['voice', 'chat']);
  return <ChipGroup ariaLabel="Channels" items={filters} selectionMode="multiple" value={v} onChange={setV} />;
}

export function SingleSelect() {
  const [v, setV] = useState<string[]>(['email']);
  return <ChipGroup ariaLabel="Channel" items={filters} selectionMode="single" value={v} onChange={setV} tone="indigo" />;
}

export function Removable() {
  const [items, setItems] = useState([
    { value: 'a', label: 'maria@acme.com' },
    { value: 'b', label: 'jordan@acme.com' },
    { value: 'c', label: 'sam@acme' , invalid: true },
  ]);
  return (
    <ChipGroup
      ariaLabel="Recipients"
      items={items}
      onRemove={(val) => setItems(items.filter((i) => i.value !== val))}
      onClearAll={() => setItems([])}
    />
  );
}

export function Collapsed() {
  return (
    <div style={{ width: 360 }}>
      <ChipGroup ariaLabel="Tags" items={filters} maxVisible={3} tone="teal" />
    </div>
  );
}
