import { Label } from 'lynn-ui';

export function Default() {
  return <Label htmlFor="x">Agent display name</Label>;
}

export function Required() {
  return <Label htmlFor="x" required>Queue name</Label>;
}

export function Optional() {
  return <Label htmlFor="x" optional>Internal note</Label>;
}

export function Disabled() {
  return <Label htmlFor="x" disabled>Archived field</Label>;
}

export function AsSpan() {
  return <Label as="span" id="grp">Notification channels</Label>;
}
