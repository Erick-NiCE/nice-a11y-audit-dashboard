import { Popover, Button } from 'lynn-ui';

export function Help() {
  return (
    <div style={{ minHeight: 220, paddingTop: 12 }}>
      <Popover
        defaultOpen
        title="Service level"
        content="Percentage of contacts answered within the target time. Calculated over the last 30 minutes."
      >
        <Button variant="secondary">What is SLA?</Button>
      </Popover>
    </div>
  );
}

export function Placements() {
  return (
    <div style={{ minHeight: 260, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Popover defaultOpen placement="right" arrow ariaLabel="Shortcut hint" content="Press / to focus search from anywhere.">
        <Button variant="ghost">Search</Button>
      </Popover>
    </div>
  );
}

export function NoTitle() {
  return (
    <div style={{ minHeight: 220, paddingTop: 12 }}>
      <Popover defaultOpen ariaLabel="Export info" arrow={false} content="Exports include the last 90 days of interactions.">
        <Button variant="secondary">Export</Button>
      </Popover>
    </div>
  );
}
