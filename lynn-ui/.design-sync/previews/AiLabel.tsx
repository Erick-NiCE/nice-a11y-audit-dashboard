import { AiLabel } from 'lynn-ui';

export function Default() {
  return <AiLabel />;
}

export function CustomText() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <AiLabel>AI briefing</AiLabel>
      <AiLabel>Draft by AI</AiLabel>
    </div>
  );
}

export function Shimmer() {
  return <AiLabel shimmer>Generating summary</AiLabel>;
}

export function BeforeContent() {
  return (
    <div style={{ maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <AiLabel />
      <p style={{ margin: 0 }}>
        Average handle time rose 9% this week, driven by billing disputes on the Tier 2 queue.
      </p>
    </div>
  );
}
