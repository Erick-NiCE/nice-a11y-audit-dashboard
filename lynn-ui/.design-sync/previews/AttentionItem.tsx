import { AttentionItem } from 'lynn-ui';

export function Signal() {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, maxWidth: 640 }}>
      <AttentionItem category="signal" actionLabel="Investigate" onAction={() => {}}>
        Average handle time on the Billing queue rose 14% since Monday.
      </AttentionItem>
    </ul>
  );
}

export function AllCategories() {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <AttentionItem category="signal" actionLabel="Investigate" onAction={() => {}}>
        Repeat calls within 7 days climbed to 18% of volume.
      </AttentionItem>
      <AttentionItem category="automate" actionLabel="Review plan" onAction={() => {}}>
        Password-reset calls (1,240 this month) can be handed to a virtual agent.
      </AttentionItem>
      <AttentionItem category="improve" actionLabel="See coaching" onAction={() => {}}>
        Empathy scores are 11 points lower on calls over 12 minutes.
      </AttentionItem>
      <AttentionItem category="knowledge" actionLabel="Add article" onAction={() => {}}>
        No help article covers duplicate-charge credits, yet 212 agents searched for one.
      </AttentionItem>
    </ul>
  );
}
