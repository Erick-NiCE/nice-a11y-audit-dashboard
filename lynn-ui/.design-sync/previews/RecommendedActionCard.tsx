import { RecommendedActionCard } from 'lynn-ui';

const wrap = { maxWidth: 480 };

export function Default() {
  return (
    <div style={wrap}>
      <RecommendedActionCard
        title="Automate password-reset calls"
        body="Password resets are 14% of Tier 1 volume and resolve with the same three steps every time."
        value="Save 4.2 hrs/week"
        actionLabel="Review automation"
        onAction={() => {}}
      />
    </div>
  );
}

export function WithoutValue() {
  return (
    <div style={wrap}>
      <RecommendedActionCard
        title="Send a confirmation when refunds post"
        body="Duplicate-charge callers phone back because nothing tells them the credit arrived."
        actionLabel="Draft message"
        onAction={() => {}}
      />
    </div>
  );
}

export function TitleOnly() {
  return (
    <div style={wrap}>
      <RecommendedActionCard title="Add a 2FA setup guide to the IVR" value="Cut repeat calls 6%" actionLabel="Open plan" />
    </div>
  );
}

export function Stacked() {
  return (
    <div style={{ ...wrap, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <RecommendedActionCard title="Automate password-reset calls" body="14% of Tier 1 volume." value="Save 4.2 hrs/week" actionLabel="Review" />
      <RecommendedActionCard title="Shorten the cancellation flow" body="Average handle time is 2 minutes over target." value="-45s AHT" actionLabel="Review" />
    </div>
  );
}
