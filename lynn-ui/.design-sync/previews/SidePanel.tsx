import { useState } from 'react';
import { SidePanel, Button, TextField } from 'lynn-ui';

const noop = () => {};

export function EditDetails() {
  const [name, setName] = useState('Billing escalations');
  return (
    <SidePanel
      open
      onClose={noop}
      title="Edit queue"
      description="Changes apply to new contacts immediately."
      footer={
        <>
          <Button variant="ghost">Cancel</Button>
          <Button variant="primary">Save</Button>
        </>
      }
    >
      <TextField label="Queue name" value={name} onChange={setName} />
    </SidePanel>
  );
}

export function LeftSmall() {
  return (
    <SidePanel open onClose={noop} side="left" size="sm" title="Filters">
      Filter interactions by channel, skill and agent group.
    </SidePanel>
  );
}

export function InlineMode() {
  return (
    <div style={{ display: 'flex', width: 720, height: 280, border: '1px solid rgba(255,255,255,0.12)' }}>
      <div style={{ flex: 1, padding: 16 }}>Interaction list</div>
      <SidePanel open onClose={noop} mode="inline" size="sm" title="Details">
        Handled by Maya Chen, 4 min 12 s.
      </SidePanel>
    </div>
  );
}
