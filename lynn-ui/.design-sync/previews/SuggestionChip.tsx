import { SuggestionChip } from 'lynn-ui';

export function Default() {
  return <SuggestionChip onClick={() => {}}>Why did average handle time go up?</SuggestionChip>;
}

export function Disabled() {
  return <SuggestionChip disabled>Which queues have the most repeat calls?</SuggestionChip>;
}

export function Row() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, maxWidth: 640 }}>
      <SuggestionChip>What are my top automation opportunities?</SuggestionChip>
      <SuggestionChip>Compare CSAT by team</SuggestionChip>
      <SuggestionChip>Show repeat calls by intent</SuggestionChip>
    </div>
  );
}
