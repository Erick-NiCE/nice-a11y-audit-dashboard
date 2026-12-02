import { Link, IconLink } from 'lynn-ui';

export function Inline() {
  return (
    <p style={{ margin: 0, maxWidth: 420 }}>
      Read the <Link href="#">release notes</Link> before updating the connector.
    </p>
  );
}

export function Variants() {
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
      <Link href="#" variant="inline">Inline link</Link>
      <Link href="#" variant="standalone">Standalone link</Link>
      <Link href="#" variant="subtle">Subtle link</Link>
    </div>
  );
}

export function External() {
  return (
    <Link href="https://example.com/docs" external variant="standalone" icon={<IconLink size={16} />}>
      Open the docs
    </Link>
  );
}

export function Disabled() {
  return <Link href="#" disabled>Audit log (no access)</Link>;
}

export function AsButton() {
  return <Link onClick={() => {}}>Show advanced options</Link>;
}
