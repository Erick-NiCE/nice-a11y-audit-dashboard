import { FeedbackBar, Message, ReasoningSection, SourceChips, StreamingText } from 'lynn-ui';

const ANSWER = `Repeat calls are about **18%** of volume, and almost all of it sits in three intents.

The biggest driver is **duplicate-charge disputes**. About 31% become repeat calls because the credit takes three to five days to post.

- Refund processing follows the same pattern
- 2FA setup is the only real first-call failure
- Cancellations complete with no visible confirmation

If you only do one thing, **send a confirmation message when the credit posts**.`;

export function UserAndAssistant() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 640 }}>
      <Message role="user">What is causing repeat calls this month?</Message>
      <Message role="assistant">
        <ReasoningSection defaultOpen>
          Pulling the repeat-caller cohort for the last 30 days, then grouping by call reason and resolution status.
        </ReasoningSection>
        <StreamingText text={ANSWER} />
        <SourceChips
          sources={[
            { id: 'segments', label: 'Call Segments' },
            { id: 'contacts', label: 'Contacts' },
          ]}
          timeRange="Last 30 days"
          onSeeMore={() => {}}
        />
        <FeedbackBar onCopy={() => {}} onRetry={() => {}} onRate={() => {}} />
      </Message>
    </div>
  );
}

export function Streaming() {
  return (
    <div style={{ maxWidth: 640 }}>
      <Message role="assistant" streaming>
        <ReasoningSection streaming>Checking which intents drive the most repeat contacts.</ReasoningSection>
        <StreamingText text={'Repeat calls are about **18%** of volume, and almost all of it is concentrated in'} streaming />
      </Message>
    </div>
  );
}

export function UserOnly() {
  return (
    <div style={{ maxWidth: 640 }}>
      <Message role="user">Show me the underlying calls for duplicate-charge disputes.</Message>
    </div>
  );
}
