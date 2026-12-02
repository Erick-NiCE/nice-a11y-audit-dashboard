import { ConfidenceMeter } from 'lynn-ui';

export function High() {
  return <ConfidenceMeter value={0.92} basis="Based on 214 matching cases" />;
}

export function LevelsBar() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 320 }}>
      <ConfidenceMeter value={0.91} basis="Based on 214 matching cases" />
      <ConfidenceMeter value={0.64} basis="Based on 12 similar conversations" />
      <ConfidenceMeter value={0.28} basis="Only 2 matching cases" />
    </div>
  );
}

export function Ring() {
  return (
    <div style={{ display: 'flex', gap: 28 }}>
      <ConfidenceMeter variant="ring" value={0.91} basis="214 cases" />
      <ConfidenceMeter variant="ring" value={0.64} basis="12 cases" />
      <ConfidenceMeter variant="ring" value={0.28} basis="2 cases" />
    </div>
  );
}

export function WithoutValue() {
  return <ConfidenceMeter value={0.7} showValue={false} basis="Model score is not calibrated" />;
}
