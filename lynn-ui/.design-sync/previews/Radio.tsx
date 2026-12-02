import { useState } from 'react';
import { Radio, RadioGroup } from 'lynn-ui';

export function Selected() {
  const [v, setV] = useState('b');
  return (
    <RadioGroup value={v} onChange={setV} ariaLabel="Plan">
      <Radio value="a" label="Starter" />
      <Radio value="b" label="Team" />
    </RadioGroup>
  );
}

export function WithDescription() {
  const [v, setV] = useState('skill');
  return (
    <div style={{ width: 360 }}>
      <RadioGroup value={v} onChange={setV} ariaLabel="Routing">
        <Radio value="idle" label="Longest idle" description="Next contact goes to the agent waiting longest." />
        <Radio value="skill" label="Skill based" description="Match on language and product expertise first." />
      </RadioGroup>
    </div>
  );
}

export function Standalone() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Radio value="on" label="Checked on its own" checked name="solo" onChange={() => {}} />
      <Radio value="off" label="Unchecked on its own" checked={false} name="solo" onChange={() => {}} />
    </div>
  );
}
