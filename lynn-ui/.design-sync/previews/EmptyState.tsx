import { EmptyState, Button, IconTags, IconBolt, IconLock } from 'lynn-ui';

export function NoResults() {
  return (
    <EmptyState
      icon={<IconTags size={24} />}
      title="No queues match these filters"
      description="Try a different skill or clear the filters to see every queue."
    >
      <Button variant="secondary">Clear filters</Button>
    </EmptyState>
  );
}

export function FirstRun() {
  return (
    <EmptyState
      tone="info"
      icon={<IconBolt size={24} />}
      title="Create your first routing rule"
      description="Rules decide which agent group receives each incoming contact."
    >
      <Button variant="primary">Create rule</Button>
    </EmptyState>
  );
}

export function LoadFailure() {
  return (
    <EmptyState
      tone="danger"
      role="alert"
      icon={<IconLock size={24} />}
      title="Could not load interaction history"
      description="The request timed out. Check your connection and try again."
    >
      <Button variant="primary">Try again</Button>
    </EmptyState>
  );
}

export function Small() {
  return (
    <div style={{ width: 320 }}>
      <EmptyState size="sm" title="No notes yet" description="Notes added during a call appear here." />
    </div>
  );
}
