import { InfoOverlay, Button } from 'lynn-ui';

const region = { position: 'relative', width: 420, height: 240, border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, overflow: 'hidden' } as const;

export function Loading() {
  return (
    <div style={region}>
      <InfoOverlay state="loading" />
    </div>
  );
}

export function NoResults() {
  return (
    <div style={region}>
      <InfoOverlay state="no-results">
        <Button variant="secondary">Clear filters</Button>
      </InfoOverlay>
    </div>
  );
}

export function ErrorState() {
  return (
    <div style={region}>
      <InfoOverlay state="error">
        <Button variant="primary">Retry</Button>
      </InfoOverlay>
    </div>
  );
}

export function NoPermission() {
  return (
    <div style={region}>
      <InfoOverlay state="no-permission" description="Ask a workspace admin for access to agent scorecards." />
    </div>
  );
}
