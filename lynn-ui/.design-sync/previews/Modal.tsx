import { useState } from 'react';
import { Modal, TextField } from 'lynn-ui';

const noop = () => {};

export function Confirm() {
  return (
    <Modal
      open
      onClose={noop}
      title="Publish this design system?"
      description="Everyone with the link will see the new components."
      confirmLabel="Publish"
      onConfirm={noop}
    >
      Version 0.2.0 adds 75 components across inputs, overlays, AI surfaces and the app shell.
    </Modal>
  );
}

export function Destructive() {
  return (
    <Modal
      open
      onClose={noop}
      tone="danger"
      title="Delete the saved audit?"
      description="This cannot be undone."
      confirmLabel="Delete audit"
      onConfirm={noop}
      size="sm"
    >
      Quarterly Board Deck Metrics and its 12 history entries will be removed for everyone it is shared with.
    </Modal>
  );
}

export function WithForm() {
  const [name, setName] = useState('Disruption Operations');
  return (
    <Modal
      open
      onClose={noop}
      title="Save to folder"
      confirmLabel="Save"
      onConfirm={noop}
    >
      <TextField label="Folder name" value={name} onChange={setName} />
    </Modal>
  );
}
