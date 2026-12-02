import { BarChart } from 'lynn-ui';

const box = { width: 600, height: 320 };
const queues = ['Billing', 'Support', 'Sales', 'Retention', 'Tech', 'Claims'];

export function Grouped() {
  return (
    <div style={box}>
      <BarChart
        label="Handle time by queue"
        title="Average handle time"
        description="Minutes, last 7 days"
        categories={queues}
        series={[
          { name: 'Voice', data: [7.2, 6.4, 5.1, 8.8, 9.6, 11.2] },
          { name: 'Chat', data: [5.1, 4.6, 3.9, 6.2, 7.4, 8.0] },
        ]}
        height={240}
      />
    </div>
  );
}

export function Stacked() {
  return (
    <div style={box}>
      <BarChart
        label="Contacts by outcome"
        title="Contacts by outcome"
        layout="stacked"
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
        series={[
          { name: 'Resolved', data: [1180, 1240, 1190, 1310, 1275] },
          { name: 'Escalated', data: [210, 190, 230, 205, 220] },
          { name: 'Abandoned', data: [96, 88, 120, 102, 134] },
        ]}
        height={240}
      />
    </div>
  );
}

export function Horizontal() {
  return (
    <div style={box}>
      <BarChart
        label="Agent ranking"
        title="Contacts handled per agent"
        orientation="horizontal"
        showValues
        categories={['Priya Raman', 'Marcus Hill', 'Elena Rossi', 'Tom Becker', 'Aisha Khan']}
        series={[{ name: 'Contacts', data: [214, 198, 187, 176, 161] }]}
        height={260}
      />
    </div>
  );
}

export function Empty() {
  return (
    <div style={box}>
      <BarChart label="Handle time" title="Average handle time" categories={[]} series={[]} emptyText="No queues selected" height={240} />
    </div>
  );
}
