import { SourceChips } from 'lynn-ui';

const wrap = { maxWidth: 640 };

export function Default() {
  return (
    <div style={wrap}>
      <SourceChips
        sources={[
          { id: 'segments', label: 'Call Segments' },
          { id: 'contacts', label: 'Contacts' },
        ]}
        timeRange="Last 30 days"
        onSeeMore={() => {}}
      />
    </div>
  );
}

export function SingleSource() {
  return (
    <div style={wrap}>
      <SourceChips sources={[{ id: 'csat', label: 'CSAT Surveys' }]} timeRange="Last 7 days" />
    </div>
  );
}

export function ManySources() {
  return (
    <div style={wrap}>
      <SourceChips
        sources={[
          { id: 'segments', label: 'Call Segments' },
          { id: 'contacts', label: 'Contacts' },
          { id: 'agents', label: 'Agent Performance' },
          { id: 'csat', label: 'CSAT Surveys' },
        ]}
        timeRange="Q3 2026"
        onSeeMore={() => {}}
        label="Answer drew on"
      />
    </div>
  );
}
