import { ReasoningSection } from 'lynn-ui';

const wrap = { maxWidth: 640 };

export function Collapsed() {
  return (
    <div style={wrap}>
      <ReasoningSection>
        Grouped the last 30 days of repeat callers by call reason, then compared resolution status on the first call.
      </ReasoningSection>
    </div>
  );
}

export function Open() {
  return (
    <div style={wrap}>
      <ReasoningSection defaultOpen>
        <p style={{ margin: 0 }}>1. Pulled all contacts from the last 30 days and flagged callers with two or more calls within 7 days.</p>
        <p style={{ margin: '8px 0 0' }}>2. Grouped the repeat cohort by call reason: duplicate charges, refunds, 2FA setup.</p>
        <p style={{ margin: '8px 0 0' }}>3. Compared first-call resolution against the average handle time of each group.</p>
      </ReasoningSection>
    </div>
  );
}

export function Streaming() {
  return (
    <div style={wrap}>
      <ReasoningSection streaming>
        Checking which intents drive the most repeat contacts, starting with billing disputes in the Tier 1 queue.
      </ReasoningSection>
    </div>
  );
}

export function CustomTitle() {
  return (
    <div style={wrap}>
      <ReasoningSection title="How this CSAT estimate was built" defaultOpen>
        Weighted survey responses by queue volume, excluding calls shorter than 30 seconds.
      </ReasoningSection>
    </div>
  );
}
