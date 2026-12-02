import { HandoffBanner } from 'lynn-ui';

const wrap = { display: 'flex', flexDirection: 'column' as const, gap: 16, maxWidth: 640 };

export function Requested() {
  return (
    <div style={wrap}>
      <HandoffBanner
        direction="agent-to-human"
        status="requested"
        reason="This refund dispute needs a billing specialist to approve the credit."
        actionLabel="Hand off now"
        onAction={() => {}}
        onCancel={() => {}}
      />
    </div>
  );
}

export function Waiting() {
  return (
    <div style={wrap}>
      <HandoffBanner
        direction="agent-to-human"
        status="waiting"
        reason="Queued for the Billing Escalations team. Average wait is under 2 minutes."
        onCancel={() => {}}
      />
    </div>
  );
}

export function Connected() {
  return (
    <div style={wrap}>
      <HandoffBanner direction="agent-to-human" status="connected" personName="Dana Whitfield" reason="Dana has the full conversation and the dispute details." />
    </div>
  );
}

export function HumanToAgent() {
  return (
    <div style={wrap}>
      <HandoffBanner
        direction="human-to-agent"
        status="connected"
        personName="Marcus Lee"
        reason="Marcus handed back the follow-up summary to the assistant."
      />
    </div>
  );
}
