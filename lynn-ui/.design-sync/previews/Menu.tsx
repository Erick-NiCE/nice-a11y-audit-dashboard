import { Menu, Button, IconCheck, IconEye } from 'lynn-ui';

export function Actions() {
  return (
    <div style={{ minHeight: 260 }}>
      <Menu
        defaultOpen
        ariaLabel="Queue actions"
        items={[
          { id: 'open', label: 'Open queue', icon: <IconEye size={16} />, shortcut: 'Enter' },
          { id: 'dup', label: 'Duplicate' },
          { id: 'export', label: 'Export history', description: 'CSV, last 30 days' },
          { type: 'separator' },
          { id: 'delete', label: 'Delete queue', danger: true },
        ]}
      >
        <Button variant="secondary">Actions</Button>
      </Menu>
    </div>
  );
}

export function Grouped() {
  return (
    <div style={{ minHeight: 300 }}>
      <Menu
        defaultOpen
        ariaLabel="View options"
        items={[
          { type: 'label', label: 'Density' },
          { id: 'cozy', type: 'radio', label: 'Cozy', checked: true },
          { id: 'compact', type: 'radio', label: 'Compact', checked: false },
          { type: 'separator' },
          { type: 'label', label: 'Columns' },
          { id: 'sla', type: 'checkbox', label: 'SLA status', checked: true },
          { id: 'agent', type: 'checkbox', label: 'Agent', checked: false },
          { id: 'locked', label: 'Reset layout', icon: <IconCheck size={16} />, disabled: true },
        ]}
      >
        <Button variant="secondary">View</Button>
      </Menu>
    </div>
  );
}
