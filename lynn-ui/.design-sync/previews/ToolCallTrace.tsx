import { ToolCallTrace } from 'lynn-ui';

const wrap = { maxWidth: 640 };

const done = {
  id: 'c1',
  name: 'query_contacts',
  status: 'success' as const,
  input: { range: 'last_30_days', filter: 'repeat_within_days <= 7' },
  output: { rows: 4218, repeat_rate: 0.18 },
  durationMs: 842,
};
const running = { id: 'c2', name: 'group_by_intent', status: 'running' as const, input: { field: 'call_reason' } };
const failed = {
  id: 'c3',
  name: 'fetch_csat_surveys',
  status: 'error' as const,
  input: { queue: 'Billing Tier 1' },
  output: { error: 'Timeout after 30s' },
  durationMs: 30000,
};

export function Default() {
  return (
    <div style={wrap}>
      <ToolCallTrace calls={[done]} />
    </div>
  );
}

export function MixedStatuses() {
  return (
    <div style={wrap}>
      <ToolCallTrace calls={[done, running, failed]} defaultOpenIds={['c3']} />
    </div>
  );
}

export function Expanded() {
  return (
    <div style={wrap}>
      <ToolCallTrace calls={[done]} defaultOpenIds={['c1']} title="Calls made for this answer" />
    </div>
  );
}
