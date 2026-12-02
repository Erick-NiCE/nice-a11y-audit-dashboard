import { AgentPlan } from 'lynn-ui';

export function InProgress() {
  return (
    <div style={{ maxWidth: 520 }}>
      <AgentPlan
        title="Plan"
        steps={[
          { id: '1', title: 'Pull repeat-caller cohort', detail: 'Last 30 days, 4,812 contacts', status: 'done' },
          { id: '2', title: 'Group by call reason', detail: 'Using resolution status and intent', status: 'active' },
          { id: '3', title: 'Rank automation opportunities', status: 'pending' },
          { id: '4', title: 'Draft recommendations', status: 'pending' },
        ]}
      />
    </div>
  );
}

export function Completed() {
  return (
    <div style={{ maxWidth: 520 }}>
      <AgentPlan
        title="Weekly CSAT review"
        steps={[
          { id: '1', title: 'Collect survey responses', status: 'done' },
          { id: '2', title: 'Flag low-score conversations', detail: '37 conversations below 3 stars', status: 'done' },
          { id: '3', title: 'Summarize coaching themes', status: 'done' },
        ]}
      />
    </div>
  );
}

export function WithFailure() {
  return (
    <div style={{ maxWidth: 520 }}>
      <AgentPlan
        steps={[
          { id: '1', title: 'Read transcripts', status: 'done' },
          { id: '2', title: 'Score empathy per agent', detail: 'Scoring service did not respond', status: 'failed' },
          { id: '3', title: 'Publish scorecard', status: 'pending' },
        ]}
      />
    </div>
  );
}
