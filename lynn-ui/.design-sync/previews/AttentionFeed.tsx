import { useState } from 'react';
import { AttentionFeed, AttentionItem } from 'lynn-ui';

const ITEMS = [
  { id: 'i1', category: 'signal', action: 'Investigate', text: 'Average handle time on the Billing queue rose 14% since Monday.' },
  { id: 'i2', category: 'automate', action: 'Review plan', text: 'Password-reset calls (1,240 this month) can be handed to a virtual agent.' },
  { id: 'i3', category: 'improve', action: 'See coaching', text: 'Empathy scores are 11 points lower on calls over 12 minutes.' },
  { id: 'i4', category: 'knowledge', action: 'Add article', text: 'No help article covers duplicate-charge credits, yet 212 agents searched for one.' },
  { id: 'i5', category: 'signal', action: 'Investigate', text: 'CSAT for chat dropped from 4.4 to 4.1 after the Tuesday release.' },
] as const;

const FILTERS = [
  { id: 'all', label: 'All', count: 5 },
  { id: 'signal', label: 'Signal', count: 2 },
  { id: 'automate', label: 'Automate', count: 1 },
  { id: 'improve', label: 'Improve', count: 1 },
  { id: 'knowledge', label: 'Knowledge', count: 1 },
];

export function AllItems() {
  const [active, setActive] = useState('all');
  const shown = ITEMS.filter((i) => active === 'all' || i.category === active);
  return (
    <div style={{ maxWidth: 640 }}>
      <AttentionFeed title="Needs your attention" filters={FILTERS} activeFilter={active} onFilterChange={setActive}>
        {shown.map((i) => (
          <AttentionItem key={i.id} category={i.category} actionLabel={i.action} onAction={() => {}}>
            {i.text}
          </AttentionItem>
        ))}
      </AttentionFeed>
    </div>
  );
}

export function FilteredToSignal() {
  const [active, setActive] = useState('signal');
  const shown = ITEMS.filter((i) => active === 'all' || i.category === active);
  return (
    <div style={{ maxWidth: 640 }}>
      <AttentionFeed title="Needs your attention" filters={FILTERS} activeFilter={active} onFilterChange={setActive}>
        {shown.map((i) => (
          <AttentionItem key={i.id} category={i.category} actionLabel={i.action} onAction={() => {}}>
            {i.text}
          </AttentionItem>
        ))}
      </AttentionFeed>
    </div>
  );
}

export function Empty() {
  return (
    <div style={{ maxWidth: 640 }}>
      <AttentionFeed
        title="Needs your attention"
        filters={FILTERS.map((f) => ({ ...f, count: 0 }))}
        activeFilter="all"
        onFilterChange={() => {}}
        empty="Nothing needs your attention right now. Queues are within target."
      >
        {null}
      </AttentionFeed>
    </div>
  );
}
