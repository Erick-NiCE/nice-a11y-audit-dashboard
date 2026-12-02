import { useState } from 'react';
import { Checkbox, CheckboxGroup, FormField } from 'lynn-ui';

export function Canonical() {
  const [v, setV] = useState<string[]>(['email', 'sms']);
  return (
    <FormField group label="Notify me by" help="Applies to SLA breach alerts.">
      <CheckboxGroup value={v} onChange={setV}>
        <Checkbox value="email" label="Email" />
        <Checkbox value="sms" label="SMS" />
        <Checkbox value="push" label="Push notification" />
        <Checkbox value="slack" label="Slack" />
      </CheckboxGroup>
    </FormField>
  );
}

export function Horizontal() {
  const [v, setV] = useState<string[]>(['voice']);
  return (
    <CheckboxGroup value={v} onChange={setV} orientation="horizontal" ariaLabel="Channels">
      <Checkbox value="voice" label="Voice" />
      <Checkbox value="chat" label="Chat" />
      <Checkbox value="email" label="Email" />
    </CheckboxGroup>
  );
}

export function Invalid() {
  return (
    <FormField group label="Report sections" error="Pick at least one section.">
      <CheckboxGroup value={[]}>
        <Checkbox value="colors" label="Colors" />
        <Checkbox value="type" label="Typography" />
        <Checkbox value="a11y" label="Accessibility" />
      </CheckboxGroup>
    </FormField>
  );
}

export function Disabled() {
  return (
    <CheckboxGroup value={['colors']} disabled ariaLabel="Locked audits">
      <Checkbox value="colors" label="Colors" />
      <Checkbox value="type" label="Typography" />
    </CheckboxGroup>
  );
}
