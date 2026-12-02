import { useState } from 'react';
import {
  AppShell, TopNav, Sidebar, PersonaTabs, BreadcrumbBar, KpiTile, LineChart, Button,
  IconLayoutBoard, IconUsers, IconTarget, IconChecklist,
} from 'lynn-ui';

const noop = () => {};
const frame = { width: 600, height: 640, position: 'relative' as const, overflow: 'hidden' };

const sections = [
  {
    id: 'main',
    items: [
      { id: 'overview', label: 'Overview', icon: <IconLayoutBoard size={18} />, active: true },
      { id: 'queues', label: 'Queues', icon: <IconUsers size={18} /> },
      { id: 'sla', label: 'Service levels', icon: <IconTarget size={18} /> },
      { id: 'quality', label: 'Quality', icon: <IconChecklist size={18} /> },
    ],
  },
];

function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
        <KpiTile label="Contacts handled" value="18,432" delta="+4.6%" sentiment="good" scope="All channels" period="Last 7 days" />
        <KpiTile label="Average handle time" value="6m 12s" delta="-8.2%" sentiment="good" scope="Voice" period="Last 7 days" />
      </div>
      <LineChart
        label="Contacts by channel"
        title="Contacts handled"
        categories={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
        series={[
          { name: 'Voice', data: [1420, 1510, 1390, 1480, 1560, 820, 640] },
          { name: 'Chat', data: [980, 1040, 1110, 1075, 1190, 760, 610] },
        ]}
        height={150}
      />
    </div>
  );
}

function Shell({ collapsed }: { collapsed?: boolean }) {
  const [persona, setPersona] = useState('supervisor');
  return (
    <div style={frame}>
      <AppShell
        contained
        defaultCollapsed={collapsed}
        topNav={<TopNav productName="Contact Center Analytics" onHelpClick={noop} onNotificationsClick={noop} notificationCount={3} initials="PR" userName="Priya Raman" onUserClick={noop} />}
        personaTabs={
          <PersonaTabs
            personas={[{ id: 'agent', label: 'Agent' }, { id: 'supervisor', label: 'Supervisor' }, { id: 'exec', label: 'Executive' }]}
            value={persona}
            onChange={setPersona}
          />
        }
        sidebar={<Sidebar sections={sections} onSelect={noop} />}
        breadcrumb={<BreadcrumbBar items={[{ label: 'Analytics', href: '#' }, { label: 'Overview' }]} actions={<Button variant="secondary" onClick={noop}>Export</Button>} />}
      >
        <Dashboard />
      </AppShell>
    </div>
  );
}

export function Canonical() {
  return <Shell />;
}

export function CollapsedRail() {
  return <Shell collapsed />;
}

export function MinimalShell() {
  return (
    <div style={{ ...frame, height: 360 }}>
      <AppShell
        contained
        topNav={<TopNav productName="Workforce Management" initials="ER" userName="Elena Rossi" onUserClick={noop} />}
        sidebar={<Sidebar sections={sections} onSelect={noop} />}
      >
        <div style={{ padding: 24, color: 'var(--lynn-color-text)' }}>No schedules published for this week yet.</div>
      </AppShell>
    </div>
  );
}
