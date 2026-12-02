import { AiBriefingCard, StreamingText } from 'lynn-ui';

const NARRATIVE =
  'Repeat calls reached **18%** of volume this week, up from 14%. Most of the increase comes from duplicate-charge disputes on the Billing queue, where credits take three to five days to post.';

const STATS = [
  { label: 'Repeat calls', value: '18%', tone: 'critical' as const },
  { label: 'Avg handle time', value: '7m 42s', tone: 'neutral' as const },
  { label: 'CSAT', value: '4.3', tone: 'success' as const },
];

const ACTIONS = [
  {
    title: 'Send a confirmation when the credit posts',
    body: 'Customers call back because they cannot see the refund landing.',
    value: 'Save 4.2 hrs/week',
    actionLabel: 'Draft message',
  },
  {
    title: 'Automate password-reset calls',
    body: '1,240 calls this month follow the same four steps.',
    value: '9% of volume',
    actionLabel: 'Review plan',
  },
];

export function Full() {
  return (
    <div style={{ maxWidth: 640 }}>
      <AiBriefingCard
        narrative={<StreamingText text={NARRATIVE} />}
        stats={STATS}
        actions={ACTIONS}
        onRefresh={() => {}}
        sourcesNote="Based on 4,812 conversations from the last 7 days"
      />
    </div>
  );
}

export function Generating() {
  return (
    <div style={{ maxWidth: 640 }}>
      <AiBriefingCard
        narrative={<StreamingText text={'Repeat calls reached **18%** of volume this week, up from 14%. Most of the increase comes from'} streaming />}
        refreshing
        onRefresh={() => {}}
        sourcesNote="Based on 4,812 conversations from the last 7 days"
      />
    </div>
  );
}

export function Collapsed() {
  return (
    <div style={{ maxWidth: 640 }}>
      <AiBriefingCard
        defaultCollapsed
        narrative={<StreamingText text={NARRATIVE} />}
        stats={STATS}
        actions={ACTIONS}
        sourcesNote="Based on 4,812 conversations from the last 7 days"
      />
    </div>
  );
}
