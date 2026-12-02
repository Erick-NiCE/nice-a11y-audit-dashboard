import { PageHeader, Button, Badge } from 'lynn-ui';

export function Detail() {
  return (
    <PageHeader
      back={{ label: 'Queues', href: '#' }}
      title="Billing escalations"
      description="Contacts routed to senior billing agents after two failed resolutions."
      meta={<Badge tone="emerald">Active</Badge>}
      actions={
        <>
          <Button variant="primary">Edit rule</Button>
          <Button variant="secondary">Duplicate</Button>
        </>
      }
    />
  );
}

export function Simple() {
  return <PageHeader title="Agent scorecards" description="Quality and handle-time results for the last 30 days." divider />;
}

export function WithMeta() {
  return (
    <PageHeader
      title="Disruption operations"
      meta={<><Badge tone="indigo">Beta</Badge><Badge tone="lynn">Superpowers</Badge></>}
      actions={<Button variant="ghost">Share</Button>}
      divider
    />
  );
}
