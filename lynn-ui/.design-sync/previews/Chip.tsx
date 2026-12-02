import { useState } from 'react';
import { Chip } from 'lynn-ui';

export function Static() {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Chip>Voice</Chip>
      <Chip tone="emerald">Resolved</Chip>
      <Chip tone="coral">Escalated</Chip>
      <Chip tone="indigo" size="sm">Billing</Chip>
    </div>
  );
}

export function Selectable() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Chip selected={a} onSelectedChange={setA}>High priority</Chip>
      <Chip selected={b} onSelectedChange={setB}>Unassigned</Chip>
      <Chip selected onSelectedChange={() => {}} tone="teal">Last 7 days</Chip>
    </div>
  );
}

export function Removable() {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Chip onRemove={() => {}}>maria@acme.com</Chip>
      <Chip onRemove={() => {}}>jordan@acme.com</Chip>
      <Chip onRemove={() => {}} invalid>not-an-email</Chip>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Chip disabled>Archived</Chip>
      <Chip disabled selected onSelectedChange={() => {}}>Locked filter</Chip>
    </div>
  );
}
