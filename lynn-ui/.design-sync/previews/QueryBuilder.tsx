import { useState } from 'react';
import { QueryBuilder } from 'lynn-ui';

const FIELDS = [
  { id: 'agent', label: 'Agent name', type: 'text' as const },
  { id: 'handle', label: 'Handle time (sec)', type: 'number' as const },
  { id: 'date', label: 'Contact date', type: 'date' as const },
  { id: 'channel', label: 'Channel', type: 'select' as const, options: [
    { value: 'voice', label: 'Voice' }, { value: 'chat', label: 'Chat' }, { value: 'email', label: 'Email' },
  ] },
  { id: 'escalated', label: 'Escalated', type: 'boolean' as const },
];

export function Canonical() {
  const [q, setQ] = useState<any>({
    id: 'g-root', combinator: 'and',
    rules: [
      { id: 'r1', field: 'channel', operator: 'is', value: 'voice' },
      { id: 'r2', field: 'handle', operator: 'gt', value: '600' },
    ],
  });
  return <QueryBuilder fields={FIELDS} value={q} onChange={(n) => setQ(n)} aria-label="Contact filter" showSummary />;
}

export function NestedGroup() {
  const [q, setQ] = useState<any>({
    id: 'g-root', combinator: 'and',
    rules: [
      { id: 'r1', field: 'date', operator: 'between', value: ['2026-11-01', '2026-11-30'] },
      { id: 'g2', combinator: 'or', rules: [
        { id: 'r2', field: 'channel', operator: 'in', value: ['chat', 'email'] },
        { id: 'r3', field: 'agent', operator: 'contains', value: 'Rivera' },
      ] },
    ],
  });
  return <QueryBuilder fields={FIELDS} value={q} onChange={(n) => setQ(n)} aria-label="Nested filter" />;
}

export function FlatAndDisabled() {
  return (
    <QueryBuilder
      fields={FIELDS}
      maxDepth={1}
      disabled
      defaultValue={{ id: 'g-root', combinator: 'or', rules: [{ id: 'r1', field: 'escalated', operator: 'is', value: 'true' }, { id: 'r2', field: 'agent', operator: 'empty', value: '' }] }}
      aria-label="Locked filter"
    />
  );
}
