import { BreadcrumbBar, Button } from 'lynn-ui';

const noop = () => {};

export function Canonical() {
  return (
    <div style={{ width: 600 }}>
      <BreadcrumbBar
        items={[
          { label: 'Analytics', href: '#' },
          { label: 'Queues', href: '#' },
          { label: 'Billing queue' },
        ]}
      />
    </div>
  );
}

export function WithActions() {
  return (
    <div style={{ width: 600 }}>
      <BreadcrumbBar
        items={[
          { label: 'Reports', href: '#' },
          { label: 'Weekly SLA summary' },
        ]}
        actions={
          <>
            <Button variant="ghost" onClick={noop}>Share</Button>
            <Button variant="secondary" onClick={noop}>Export</Button>
          </>
        }
      />
    </div>
  );
}
