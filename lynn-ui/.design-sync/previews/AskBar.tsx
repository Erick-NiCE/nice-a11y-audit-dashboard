import { useState } from 'react';
import { AskBar } from 'lynn-ui';

const scopes = [
  { id: 'all', label: 'All conversations' },
  { id: 'billing', label: 'Billing queue' },
  { id: 'voice', label: 'Voice only' },
];

export function Empty() {
  const [value, setValue] = useState('');
  return (
    <div style={{ maxWidth: 640 }}>
      <AskBar value={value} onChange={setValue} onSubmit={() => {}} placeholder="Ask about handle time, CSAT or repeat calls" />
    </div>
  );
}

export function WithScope() {
  const [value, setValue] = useState('Why did repeat calls go up last week?');
  const [scope, setScope] = useState('billing');
  return (
    <div style={{ maxWidth: 640 }}>
      <AskBar value={value} onChange={setValue} onSubmit={() => {}} scopes={scopes} scope={scope} onScopeChange={setScope} />
    </div>
  );
}

export function Streaming() {
  return (
    <div style={{ maxWidth: 640 }}>
      <AskBar value="" onChange={() => {}} onSubmit={() => {}} onStop={() => {}} streaming scopes={scopes} scope="all" />
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ maxWidth: 640 }}>
      <AskBar value="" onChange={() => {}} onSubmit={() => {}} disabled placeholder="Asking is unavailable while data refreshes" />
    </div>
  );
}
