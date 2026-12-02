import { AgentError } from 'lynn-ui';

const wrap = { maxWidth: 520 } as const;

export function Failed() {
  return (
    <div style={wrap}>
      <AgentError
        kind="failed"
        details="Request 8f3a-21c: upstream timeout reading Call Segments (503)"
        retryLabel="Try again"
        onRetry={() => {}}
      >
        The agent could not finish the repeat-call analysis. Nothing was changed. Try again in a moment.
      </AgentError>
    </div>
  );
}

export function Refused() {
  return (
    <div style={wrap}>
      <AgentError kind="refused" secondaryLabel="Contact support" onSecondary={() => {}}>
        The agent will not export individual customer recordings. Aggregate handle time and CSAT are available instead.
      </AgentError>
    </div>
  );
}

export function Blocked() {
  return (
    <div style={wrap}>
      <AgentError kind="blocked" secondaryLabel="Request access" onSecondary={() => {}}>
        This agent does not have access to the Quality Management workspace. Ask an admin to grant it.
      </AgentError>
    </div>
  );
}

export function Timeout() {
  return (
    <div style={wrap}>
      <AgentError
        kind="timeout"
        title="The analysis took too long"
        retryLabel="Retry with a shorter range"
        onRetry={() => {}}
      >
        Covering 12 months of conversations was too much for one run. Narrow the date range to the last 30 days.
      </AgentError>
    </div>
  );
}
