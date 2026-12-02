import { Panel, Button, TextField } from 'lynn-ui';
import { useState } from 'react';

export function Outlined() {
  return (
    <div style={{ width: 460 }}>
      <Panel title="Routing" description="Where new contacts are sent first." actions={<Button variant="ghost">Edit</Button>}>
        Contacts are matched on skill, then language, then agent availability.
      </Panel>
    </div>
  );
}

export function Variants() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 460 }}>
      <Panel variant="raised" title="Raised">Neumorphic surface for primary groups.</Panel>
      <Panel variant="flat" title="Flat">No chrome, just the heading and content.</Panel>
    </div>
  );
}

export function Collapsible() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 460 }}>
      <Panel title="General" collapsible defaultOpen>
        Display name, locale and time zone for this workspace.
      </Panel>
      <Panel title="Advanced" collapsible defaultOpen={false}>
        Retention and export settings.
      </Panel>
    </div>
  );
}

export function WithFooter() {
  const [name, setName] = useState('Tier 2 Support');
  return (
    <div style={{ width: 460 }}>
      <Panel
        title="Team details"
        footer={
          <>
            <Button variant="ghost">Cancel</Button>
            <Button variant="primary">Save</Button>
          </>
        }
      >
        <TextField label="Team name" value={name} onChange={setName} />
      </Panel>
    </div>
  );
}
