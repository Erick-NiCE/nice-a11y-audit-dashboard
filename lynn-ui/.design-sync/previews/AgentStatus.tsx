import { AgentStatus } from 'lynn-ui';

export function Available() {
  return <AgentStatus status="available" name="Scheduling agent" />;
}

export function Busy() {
  return <AgentStatus status="busy" name="Quality agent" task="Reviewing 12 conversations" />;
}

export function Offline() {
  return <AgentStatus status="offline" name="Forecasting agent" />;
}

export function AgentList() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <AgentStatus status="busy" name="Quality agent" task="Scoring 48 calls against the empathy rubric" />
      <AgentStatus status="available" name="Scheduling agent" />
      <AgentStatus status="offline" name="Forecasting agent" />
    </div>
  );
}
