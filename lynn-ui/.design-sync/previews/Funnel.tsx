import { Funnel } from 'lynn-ui';

const box = { width: 560, height: 300 };

export function Canonical() {
  return (
    <div style={box}>
      <Funnel
        label="Callback conversion"
        title="Contact resolution funnel"
        description="Voice, last 7 days"
        stages={[
          { label: 'Offered', value: 9840 },
          { label: 'Answered', value: 8920 },
          { label: 'Resolved on first contact', value: 7350 },
          { label: 'Survey completed', value: 2910 },
          { label: 'Satisfied', value: 2410 },
        ]}
      />
    </div>
  );
}

export function Tones() {
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {(['emerald', 'coral'] as const).map((t) => (
        <div key={t} style={{ width: 360, height: 240 }}>
          <Funnel
            label={`Chat funnel ${t}`}
            title={`Tone: ${t}`}
            tone={t}
            stages={[
              { label: 'Started', value: 5400 },
              { label: 'Agent joined', value: 4750 },
              { label: 'Resolved', value: 3980 },
            ]}
          />
        </div>
      ))}
    </div>
  );
}

export function Loading() {
  return (
    <div style={box}>
      <Funnel label="Funnel" title="Contact resolution funnel" stages={[]} loading />
    </div>
  );
}

export function Empty() {
  return (
    <div style={box}>
      <Funnel label="Funnel" title="Contact resolution funnel" stages={[]} emptyText="No contacts offered" />
    </div>
  );
}
