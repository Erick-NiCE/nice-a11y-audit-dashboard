import { useState } from 'react';
import { Radio, RadioGroup, FormField } from 'lynn-ui';

export function Canonical() {
  const [v, setV] = useState('standard');
  return (
    <FormField group label="Routing strategy" help="Applies to new queues.">
      <RadioGroup value={v} onChange={setV}>
        <Radio value="standard" label="Longest idle" />
        <Radio value="skill" label="Skill based" />
        <Radio value="priority" label="Priority first" />
      </RadioGroup>
    </FormField>
  );
}

export function Horizontal() {
  const [v, setV] = useState('week');
  return (
    <RadioGroup value={v} onChange={setV} orientation="horizontal" ariaLabel="Report range">
      <Radio value="day" label="Day" />
      <Radio value="week" label="Week" />
      <Radio value="month" label="Month" />
    </RadioGroup>
  );
}

export function Invalid() {
  return (
    <FormField group label="Escalation path" error="Choose how escalations are handled.">
      <RadioGroup value="">
        <Radio value="sup" label="Supervisor" />
        <Radio value="tier2" label="Tier 2 team" />
      </RadioGroup>
    </FormField>
  );
}

export function Disabled() {
  return (
    <RadioGroup value="a" disabled ariaLabel="Locked">
      <Radio value="a" label="Managed by admin" />
      <Radio value="b" label="Custom" />
    </RadioGroup>
  );
}
