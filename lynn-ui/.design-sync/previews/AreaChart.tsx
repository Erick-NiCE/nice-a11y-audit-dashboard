import { AreaChart } from 'lynn-ui';

const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
const box = { width: 600, height: 320 };

export function Canonical() {
  return (
    <div style={box}>
      <AreaChart
        label="Contacts in queue"
        title="Contacts in queue"
        description="Billing queue, today"
        categories={hours}
        series={[{ name: 'Waiting', data: [12, 28, 41, 55, 38, 47, 33, 21] }]}
        height={240}
      />
    </div>
  );
}

export function Stacked() {
  return (
    <div style={box}>
      <AreaChart
        label="Contacts by channel"
        title="Contacts by channel"
        categories={hours}
        stacked
        series={[
          { name: 'Voice', data: [120, 210, 260, 310, 240, 280, 250, 190] },
          { name: 'Chat', data: [80, 150, 190, 220, 170, 200, 185, 140] },
          { name: 'Email', data: [40, 60, 85, 90, 70, 75, 66, 52] },
        ]}
        height={240}
      />
    </div>
  );
}

export function Overlaid() {
  return (
    <div style={box}>
      <AreaChart
        label="Offered vs handled"
        title="Offered vs handled"
        categories={hours}
        series={[
          { name: 'Offered', data: [140, 240, 310, 360, 290, 330, 300, 230] },
          { name: 'Handled', data: [132, 228, 284, 318, 270, 301, 283, 221] },
        ]}
        height={240}
      />
    </div>
  );
}

export function Loading() {
  return (
    <div style={box}>
      <AreaChart label="Contacts in queue" title="Contacts in queue" categories={[]} series={[]} loading height={240} />
    </div>
  );
}
