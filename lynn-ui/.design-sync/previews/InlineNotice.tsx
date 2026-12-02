import { useState } from 'react';
import { InlineNotice } from 'lynn-ui';

export function Types() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 460 }}>
      <InlineNotice type="info" title="Heads up">Scorecards refresh every 15 minutes.</InlineNotice>
      <InlineNotice type="success" title="Saved">Routing rule "Billing escalations" is live.</InlineNotice>
      <InlineNotice type="warning" title="Sync delayed">Genesys import is 20 minutes behind.</InlineNotice>
      <InlineNotice type="error" title="Could not save">The skill name is already in use.</InlineNotice>
    </div>
  );
}

export function Dismissible() {
  const [show, setShow] = useState(true);
  return (
    <div style={{ width: 460 }}>
      <InlineNotice type="warning" title="Unpublished changes" show={show} onClose={() => setShow(false)}>
        3 queues have edits that agents cannot see yet.
      </InlineNotice>
    </div>
  );
}
