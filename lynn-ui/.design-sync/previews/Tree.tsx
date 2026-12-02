import { useState } from 'react';
import { Tree } from 'lynn-ui';

const NODES = [
  { id: 'tokens', label: 'Tokens', children: [
    { id: 'color', label: 'Color' },
    { id: 'type', label: 'Typography' },
    { id: 'space', label: 'Spacing' },
  ] },
  { id: 'components', label: 'Components', children: [
    { id: 'inputs', label: 'Inputs', children: [
      { id: 'button', label: 'Button' },
      { id: 'checkbox', label: 'Checkbox' },
    ] },
    { id: 'feedback', label: 'Feedback', children: [{ id: 'alert', label: 'Alert' }, { id: 'toast', label: 'Toast' }] },
  ] },
  { id: 'patterns', label: 'Patterns', children: [{ id: 'forms', label: 'Forms' }] },
  { id: 'changelog', label: 'Changelog', disabled: true },
];

export function Canonical() {
  const [sel, setSel] = useState<string[]>(['button']);
  return <Tree nodes={NODES} aria-label="Design system outline" selected={sel} onSelectedChange={setSel} defaultExpanded={['components', 'inputs']} />;
}

export function MultiSelect() {
  const [sel, setSel] = useState<string[]>(['color', 'space']);
  return <Tree nodes={NODES} aria-label="Token groups" selectionMode="multiple" selected={sel} onSelectedChange={setSel} defaultExpanded={['tokens']} />;
}

export function NavigationOnly() {
  return <Tree nodes={NODES} aria-label="Docs navigation" selectionMode="none" defaultExpanded={['components', 'feedback']} />;
}
