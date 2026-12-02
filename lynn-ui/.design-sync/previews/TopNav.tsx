import { TopNav } from 'lynn-ui';

const noop = () => {};
const apps = [
  { id: 'analytics', label: 'Analytics', description: 'Dashboards and reports' },
  { id: 'wfm', label: 'Workforce', description: 'Forecasting and scheduling' },
  { id: 'qm', label: 'Quality', description: 'Evaluations and coaching' },
];

export function Canonical() {
  return (
    <div style={{ width: 600 }}>
      <TopNav productName="Contact Center Analytics" apps={apps} currentApp="analytics" onAppChange={noop} onHelpClick={noop} onNotificationsClick={noop} notificationCount={3} initials="PR" userName="Priya Raman" onUserClick={noop} />
    </div>
  );
}

export function Minimal() {
  return (
    <div style={{ width: 600 }}>
      <TopNav productName="Contact Center Analytics" initials="MH" userName="Marcus Hill" onUserClick={noop} />
    </div>
  );
}

export function NoUnread() {
  return (
    <div style={{ width: 600 }}>
      <TopNav productName="Workforce Management" apps={apps} currentApp="wfm" onAppChange={noop} onHelpClick={noop} onNotificationsClick={noop} notificationCount={0} initials="ER" userName="Elena Rossi" onUserClick={noop} />
    </div>
  );
}
