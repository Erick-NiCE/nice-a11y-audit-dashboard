import { useState } from 'react';
import { FilterBar, Button } from 'lynn-ui';

const defs = [
  { id: 'channel', label: 'Channel', options: [{ value: 'voice', label: 'Voice' }, { value: 'chat', label: 'Chat' }, { value: 'email', label: 'Email' }] },
  { id: 'queue', label: 'Queue', options: [{ value: 'billing', label: 'Billing' }, { value: 'support', label: 'Support' }, { value: 'sales', label: 'Sales' }] },
  { id: 'range', label: 'Date range', options: [{ value: '7d', label: 'Last 7 days' }, { value: '30d', label: 'Last 30 days' }] },
];

function useFilters(initial: Record<string, string | null>) {
  const [vals, setVals] = useState(initial);
  const filters = defs.map((d) => ({ ...d, value: vals[d.id] ?? null }));
  const onFilterChange = (id: string, value: string | null) => setVals((p) => ({ ...p, [id]: value }));
  return { filters, onFilterChange, setVals };
}

export function Empty() {
  const f = useFilters({});
  return (
    <div style={{ width: 600 }}>
      <FilterBar filters={f.filters} onFilterChange={f.onFilterChange} />
    </div>
  );
}

export function Applied() {
  const f = useFilters({ channel: 'voice', queue: 'billing', range: '7d' });
  return (
    <div style={{ width: 600 }}>
      <FilterBar filters={f.filters} onFilterChange={f.onFilterChange} resultCount={1284} />
    </div>
  );
}

export function WithSearch() {
  const f = useFilters({ channel: 'chat' });
  const [q, setQ] = useState('');
  return (
    <div style={{ width: 600 }}>
      <FilterBar
        filters={f.filters}
        onFilterChange={f.onFilterChange}
        search={q}
        onSearchChange={setQ}
        searchPlaceholder="Search agents"
        resultCount={312}
      >
        <Button variant="secondary">Save view</Button>
      </FilterBar>
    </div>
  );
}
