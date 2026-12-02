import { useState } from 'react';
import { Checkbox, CheckboxGroup } from 'lynn-ui';

export function States() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Checkbox label="Email me release notes" defaultChecked />
      <Checkbox label="Share anonymous usage data" />
      <Checkbox label="Select all audits" indeterminate />
      <Checkbox label="Archived reports (read only)" disabled defaultChecked />
    </div>
  );
}

export function WithDescription() {
  const [on, setOn] = useState(true);
  return (
    <Checkbox
      label="Turn on weekly summaries"
      description="One email each Monday with your compliance score and the three biggest changes."
      checked={on}
      onChange={setOn}
    />
  );
}

export function Group() {
  const [value, setValue] = useState<string[]>(['colors', 'type']);
  return (
    <CheckboxGroup value={value} onChange={setValue} ariaLabel="Audit categories">
      <Checkbox value="colors" label="Colors" />
      <Checkbox value="type" label="Typography" />
      <Checkbox value="spacing" label="Spacing" />
      <Checkbox value="a11y" label="Accessibility" />
    </CheckboxGroup>
  );
}

export function Invalid() {
  return <Checkbox label="I accept the terms" invalid />;
}
