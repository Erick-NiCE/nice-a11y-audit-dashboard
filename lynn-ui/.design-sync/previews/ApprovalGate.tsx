import { useState } from 'react';
import { ApprovalGate } from 'lynn-ui';

const details = [
  { label: 'Customer', value: 'Dana Lee' },
  { label: 'Amount', value: '$42.00' },
  { label: 'Reason', value: 'Duplicate charge, order 20931' },
];

export function Pending() {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');
  return (
    <div style={{ maxWidth: 520 }}>
      <ApprovalGate
        title="Refund $42.00 to Dana Lee?"
        description="The credit posts to the original card within 3 to 5 days and a confirmation is sent."
        details={details}
        risk="medium"
        status={status}
        onApprove={() => setStatus('approved')}
        onReject={() => setStatus('rejected')}
      />
    </div>
  );
}

export function HighRisk() {
  return (
    <div style={{ maxWidth: 520 }}>
      <ApprovalGate
        title="Close 214 open cases older than 90 days?"
        description="Cases will be marked resolved and customers will not be notified."
        details={[
          { label: 'Cases', value: '214' },
          { label: 'Queue', value: 'Billing, Tier 2' },
        ]}
        risk="high"
        status="pending"
        approveLabel="Close cases"
        rejectLabel="Keep open"
      />
    </div>
  );
}

export function Busy() {
  return (
    <div style={{ maxWidth: 520 }}>
      <ApprovalGate title="Refund $42.00 to Dana Lee?" details={details} risk="low" status="pending" busy />
    </div>
  );
}

export function Approved() {
  return (
    <div style={{ maxWidth: 520 }}>
      <ApprovalGate title="Refund $42.00 to Dana Lee?" details={details} risk="low" status="approved" />
    </div>
  );
}

export function Rejected() {
  return (
    <div style={{ maxWidth: 520 }}>
      <ApprovalGate title="Refund $42.00 to Dana Lee?" details={details} risk="low" status="rejected" />
    </div>
  );
}
