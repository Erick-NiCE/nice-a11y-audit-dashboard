import { StreamingText } from 'lynn-ui';

const RICH = `## Repeat calls this month

Repeat calls are about **18%** of volume, and almost all of it sits in three intents. The *biggest* driver is duplicate-charge disputes.

- Refund processing follows the same pattern
- 2FA setup is the only real first-call failure
- Cancellations complete with no visible confirmation

1. Send a confirmation when the credit posts
2. Add a 2FA guide to the IVR

> Customers who get a confirmation call back 40% less often.

Run \`repeat_rate\` per queue with:

\`\`\`sql
SELECT queue, COUNT(*) AS repeats
FROM contacts
WHERE repeat_within_days <= 7
GROUP BY queue;
\`\`\``;

const wrap = { maxWidth: 640 };

export function Rich() {
  return (
    <div style={wrap}>
      <StreamingText text={RICH} />
    </div>
  );
}

export function Streaming() {
  return (
    <div style={wrap}>
      <StreamingText text={'Repeat calls are about **18%** of volume, and the largest share comes from duplicate-charge disputes, where the credit takes three to'} streaming animated={false} />
    </div>
  );
}

export function HalfArrivedBold() {
  return (
    <div style={wrap}>
      <StreamingText text={'Average handle time rose to **6 min 40'} streaming animated={false} />
    </div>
  );
}

export function ShortAnswer() {
  return (
    <div style={wrap}>
      <StreamingText text={'CSAT is **4.3 out of 5** this week, up 0.2 from last week.'} />
    </div>
  );
}
