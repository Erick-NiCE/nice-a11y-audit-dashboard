import { Divider } from 'lynn-ui';

export function Horizontal() {
  return (
    <div style={{ width: 360 }}>
      <p style={{ margin: 0 }}>Agent availability</p>
      <Divider />
      <p style={{ margin: 0 }}>Queue settings</p>
    </div>
  );
}

export function WithLabel() {
  return (
    <div style={{ width: 360 }}>
      <Divider label="or" />
    </div>
  );
}

export function Vertical() {
  return (
    <div style={{ display: 'flex', alignItems: 'stretch', height: 32, gap: 4 }}>
      <span>Inbox</span>
      <Divider orientation="vertical" />
      <span>Assigned</span>
      <Divider orientation="vertical" />
      <span>Closed</span>
    </div>
  );
}

export function Subtle() {
  return (
    <div style={{ width: 360 }}>
      <p style={{ margin: 0 }}>Today</p>
      <Divider subtle spacing="sm" />
      <p style={{ margin: 0 }}>Yesterday</p>
      <Divider subtle spacing="sm" />
      <p style={{ margin: 0 }}>Last week</p>
    </div>
  );
}
