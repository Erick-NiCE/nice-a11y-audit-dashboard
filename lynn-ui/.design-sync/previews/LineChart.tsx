import { LineChart } from 'lynn-ui';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const box = { width: 600, height: 320 };

export function Canonical() {
  return (
    <div style={box}>
      <LineChart
        label="Contacts handled by channel"
        title="Contacts handled"
        description="By channel, last 7 days"
        categories={days}
        series={[
          { name: 'Voice', data: [1420, 1510, 1390, 1480, 1560, 820, 640] },
          { name: 'Chat', data: [980, 1040, 1110, 1075, 1190, 760, 610] },
          { name: 'Email', data: [540, 520, 565, 580, 530, 310, 275] },
        ]}
        height={240}
      />
    </div>
  );
}

export function SingleSeries() {
  return (
    <div style={box}>
      <LineChart
        label="CSAT trend"
        title="CSAT"
        categories={['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6', 'Wk 7', 'Wk 8']}
        series={[{ name: 'CSAT %', data: [88.2, 89.1, 87.6, 90.3, 91.0, 90.4, 92.2, 93.1] }]}
        valueFormat={(v) => `${v.toFixed(1)}%`}
        height={240}
      />
    </div>
  );
}

export function Loading() {
  return (
    <div style={box}>
      <LineChart label="Handle time" title="Average handle time" categories={[]} series={[]} loading height={240} />
    </div>
  );
}

export function Empty() {
  return (
    <div style={box}>
      <LineChart label="Handle time" title="Average handle time" categories={[]} series={[]} emptyText="No contacts in this range" height={240} />
    </div>
  );
}
