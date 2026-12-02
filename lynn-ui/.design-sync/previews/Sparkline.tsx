import { Sparkline } from 'lynn-ui';

const aht = [412, 405, 418, 399, 392, 387, 395, 381, 376, 372, 379, 368, 361, 355];
const csat = [88, 89, 87, 90, 91, 90, 92, 93, 92, 94, 93, 95];

export function Canonical() {
  return <div style={{ padding: 8 }}><Sparkline data={aht} label="Average handle time, last 14 days" /></div>;
}

export function Tones() {
  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center', padding: 8 }}>
      {(['blue', 'emerald', 'indigo', 'coral', 'teal', 'lynn'] as const).map((t) => (
        <Sparkline key={t} data={csat} tone={t} label={`CSAT, ${t}`} />
      ))}
    </div>
  );
}

export function AreaLarge() {
  return <Sparkline data={aht} area width={280} height={64} tone="electric-blue" label="Handle time with fill" />;
}

export function BesideNumber() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: 'var(--lynn-color-text)' }}>
      <div>
        <div style={{ fontSize: 12, color: 'var(--lynn-color-text-secondary)' }}>Contacts handled</div>
        <div style={{ fontSize: 28, fontWeight: 600 }}>18,432</div>
      </div>
      <Sparkline data={[1210, 1340, 1280, 1415, 1502, 1466, 1588]} area tone="emerald" width={120} height={40} label="Contacts handled, last 7 days" />
    </div>
  );
}
