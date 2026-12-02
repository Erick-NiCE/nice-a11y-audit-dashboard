import { useState } from 'react';
import { Wizard, TextField } from 'lynn-ui';

export function Basic() {
  const [name, setName] = useState('Weekend coverage');
  const [skill, setSkill] = useState('Billing');
  return (
    <div style={{ width: 640 }}>
      <Wizard
        onCancel={() => {}}
        onFinish={() => {}}
        steps={[
          { id: 'name', label: 'Name', description: 'Name the rule', content: <TextField label="Rule name" value={name} onChange={setName} /> },
          { id: 'skill', label: 'Skill', description: 'Pick a skill', content: <TextField label="Required skill" value={skill} onChange={setSkill} /> },
          { id: 'review', label: 'Review', content: <p style={{ margin: 0 }}>Publish "{name}" for {skill}?</p> },
        ]}
      />
    </div>
  );
}

export function MidFlow() {
  const [email, setEmail] = useState('maya.chen@example.com');
  return (
    <div style={{ width: 640 }}>
      <Wizard
        defaultCurrent="invite"
        allowJump="any"
        steps={[
          { id: 'team', label: 'Team', content: <p style={{ margin: 0 }}>Team created.</p> },
          { id: 'invite', label: 'Invite', optional: true, content: <TextField label="Invite by email" value={email} onChange={setEmail} /> },
          { id: 'done', label: 'Finish', content: <p style={{ margin: 0 }}>All set.</p> },
        ]}
      />
    </div>
  );
}
