import { FollowUpChips } from 'lynn-ui';

export function Default() {
  return (
    <div style={{ maxWidth: 640 }}>
      <FollowUpChips
        suggestions={[
          'Which queues have the highest repeat-call rate?',
          'How did average handle time change week over week?',
          'Show automation opportunities for refund calls',
        ]}
        onSelect={() => {}}
      />
    </div>
  );
}

export function TwoSuggestions() {
  return (
    <div style={{ maxWidth: 640 }}>
      <FollowUpChips
        suggestions={['Break this down by team', 'What changed since last month?']}
        onSelect={() => {}}
        ariaLabel="Ask next"
      />
    </div>
  );
}
