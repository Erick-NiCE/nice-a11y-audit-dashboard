import { useState } from 'react';
import { Sidebar, Badge, IconTarget, IconUsers, IconChecklist, IconNotes, IconWorld, IconLayoutBoard } from 'lynn-ui';

const frame = { width: 260, height: 560, position: 'relative' as const };

function sections(active: string) {
  return [
    {
      id: 'main',
      items: [
        { id: 'overview', label: 'Overview', icon: <IconLayoutBoard size={18} />, active: active === 'overview' },
        {
          id: 'queues',
          label: 'Queues',
          icon: <IconUsers size={18} />,
          defaultOpen: true,
          children: [
            { id: 'billing', label: 'Billing', active: active === 'billing' },
            { id: 'support', label: 'Support', active: active === 'support' },
            { id: 'sales', label: 'Sales', active: active === 'sales' },
          ],
        },
        { id: 'sla', label: 'Service levels', icon: <IconTarget size={18} />, badge: <Badge tone="coral">2</Badge> },
      ],
    },
    {
      id: 'quality',
      label: 'Quality',
      items: [
        { id: 'evals', label: 'Evaluations', icon: <IconChecklist size={18} /> },
        { id: 'reports', label: 'Reports', icon: <IconNotes size={18} /> },
      ],
    },
  ];
}

export function Canonical() {
  const [a, setA] = useState('billing');
  return (
    <div style={frame}>
      <Sidebar sections={sections(a)} onSelect={setA} />
    </div>
  );
}

export function WithSavedViews() {
  const [a, setA] = useState('overview');
  return (
    <div style={frame}>
      <Sidebar
        sections={sections(a)}
        onSelect={setA}
        savedItems={[{ id: 'v1', label: 'Voice SLA, this week', icon: <IconWorld size={18} /> }, { id: 'v2', label: 'Abandon spikes', icon: <IconWorld size={18} /> }]}
        sharedItems={[{ id: 's1', label: 'Exec weekly review', icon: <IconNotes size={18} /> }]}
      />
    </div>
  );
}

export function Collapsed() {
  return (
    <div style={{ ...frame, width: 72 }}>
      <Sidebar sections={sections('overview')} collapsed />
    </div>
  );
}
