import { Breadcrumb } from 'lynn-ui';

export function Canonical() {
  return (
    <Breadcrumb
      items={[
        { label: 'Analytics', href: '#' },
        { label: 'Queues', href: '#' },
        { label: 'Billing queue' },
      ]}
    />
  );
}

export function Collapsed() {
  return (
    <Breadcrumb
      maxItems={4}
      items={[
        { label: 'Home', href: '#' },
        { label: 'Analytics', href: '#' },
        { label: 'Queues', href: '#' },
        { label: 'Voice', href: '#' },
        { label: 'Billing', href: '#' },
        { label: 'Agent performance' },
      ]}
    />
  );
}

export function TwoLevels() {
  return <Breadcrumb items={[{ label: 'Reports', href: '#' }, { label: 'Weekly SLA summary' }]} />;
}
