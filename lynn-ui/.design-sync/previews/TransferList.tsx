import { useState } from 'react';
import { TransferList } from 'lynn-ui';

const ITEMS = [
  { id: 'queue', label: 'View queues' },
  { id: 'reports', label: 'Run reports' },
  { id: 'coach', label: 'Coach agents' },
  { id: 'schedule', label: 'Edit schedules' },
  { id: 'billing', label: 'Manage billing' },
  { id: 'admin', label: 'Administer users', disabled: true },
];

export function Canonical() {
  const [v, setV] = useState<string[]>(['queue', 'reports']);
  return <TransferList items={ITEMS} value={v} onChange={setV} sourceTitle="Available permissions" targetTitle="Assigned to Supervisors" aria-label="Supervisor permissions" listHeight={200} />;
}

export function Searchable() {
  const [v, setV] = useState<string[]>(['coach']);
  return <TransferList items={ITEMS} value={v} onChange={setV} searchable sourceTitle="Columns" targetTitle="Visible columns" aria-label="Report columns" listHeight={200} />;
}

export function Disabled() {
  return <TransferList items={ITEMS} defaultValue={['queue', 'schedule']} disabled aria-label="Locked permissions" sourceTitle="Available" targetTitle="Assigned" listHeight={200} />;
}
