import { ActionBar, Button } from 'lynn-ui';

const noop = () => {};

export function Selection() {
  return (
    <ActionBar
      open
      message="3 queues selected"
      onDismiss={noop}
      actions={
        <>
          <Button variant="secondary">Reassign</Button>
          <Button variant="primary">Archive</Button>
        </>
      }
    />
  );
}

export function Tones() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <ActionBar open tone="info" message="Exporting 1,204 call records" actions={<Button variant="ghost">Stop</Button>} />
      <ActionBar open tone="success" message="Routing rules published" onDismiss={noop} />
      <ActionBar open tone="danger" message="Unsaved changes will be lost" actions={<Button variant="secondary">Discard</Button>} />
    </div>
  );
}
