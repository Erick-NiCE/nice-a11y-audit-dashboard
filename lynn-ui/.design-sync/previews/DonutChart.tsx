import { DonutChart } from 'lynn-ui';

const box = { width: 520 };
const channels = [
  { label: 'Voice', value: 8420 },
  { label: 'Chat', value: 5310 },
  { label: 'Email', value: 2680 },
  { label: 'Messaging', value: 1480 },
  { label: 'Social', value: 542 },
];

export function Canonical() {
  return (
    <div style={box}>
      <DonutChart label="Contacts by channel" title="Contacts by channel" description="Last 7 days" data={channels} height={200} />
    </div>
  );
}

export function CustomCenter() {
  return (
    <div style={box}>
      <DonutChart
        label="CSAT responses"
        title="CSAT responses"
        data={[
          { label: 'Satisfied', value: 1612 },
          { label: 'Neutral', value: 204 },
          { label: 'Dissatisfied', value: 118 },
        ]}
        centerValue="83%"
        centerLabel="Satisfied"
        height={200}
      />
    </div>
  );
}

export function Loading() {
  return (
    <div style={box}>
      <DonutChart label="Contacts by channel" title="Contacts by channel" data={[]} loading height={200} />
    </div>
  );
}

export function Empty() {
  return (
    <div style={box}>
      <DonutChart label="Contacts by channel" title="Contacts by channel" data={[]} emptyText="No contacts yet today" height={200} />
    </div>
  );
}
