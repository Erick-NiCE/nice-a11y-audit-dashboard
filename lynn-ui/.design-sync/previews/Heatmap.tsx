import { Heatmap } from 'lynn-ui';

const box = { width: 600, height: 340 };
const hours = ['08', '10', '12', '14', '16', '18'];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const volume = [
  [120, 310, 280, 340, 290, 150],
  [135, 330, 300, 360, 310, 160],
  [128, 320, 290, 350, 300, 142],
  [140, 345, 315, 372, 322, 170],
  [118, 290, 260, 310, 250, 120],
];

export function Canonical() {
  return (
    <div style={box}>
      <Heatmap label="Contact volume by hour" title="Contact volume" description="Contacts per 2-hour block" rows={days} columns={hours} values={volume} />
    </div>
  );
}

export function Tone() {
  return (
    <div style={box}>
      <Heatmap
        label="Abandon rate"
        title="Abandon rate by hour"
        tone="coral"
        rows={days}
        columns={hours}
        valueFormat={(v) => `${v}%`}
        values={[
          [4, 6, 5, 9, 7, 3],
          [3, 5, 6, 8, 6, 3],
          [4, 6, 5, 10, 8, 4],
          [5, 7, 7, 12, 9, 4],
          [3, 4, 4, 7, 5, 2],
        ]}
      />
    </div>
  );
}

export function NoValues() {
  return (
    <div style={box}>
      <Heatmap label="Staffing coverage" title="Staffing coverage" tone="emerald" showValues={false} rows={days} columns={hours} values={volume} />
    </div>
  );
}

export function Loading() {
  return (
    <div style={box}>
      <Heatmap label="Contact volume" title="Contact volume" rows={[]} columns={[]} values={[]} loading />
    </div>
  );
}
