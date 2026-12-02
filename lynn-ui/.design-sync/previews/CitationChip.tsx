import { CitationChip } from 'lynn-ui';

export function Default() {
  return <CitationChip count={3} onClick={() => {}} />;
}

export function WithNoun() {
  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <CitationChip count={1} noun="conversation" onClick={() => {}} />
      <CitationChip count={12} noun="conversations" onClick={() => {}} />
      <CitationChip count={48} noun="documents" onClick={() => {}} />
    </div>
  );
}

export function InlineInSentence() {
  return (
    <p style={{ maxWidth: 520, margin: 0, lineHeight: 1.8 }}>
      Duplicate-charge disputes drive 31% of repeat calls <CitationChip count={14} noun="conversations" onClick={() => {}} /> because the credit takes
      three to five days to post <CitationChip count={3} noun="documents" onClick={() => {}} />.
    </p>
  );
}
