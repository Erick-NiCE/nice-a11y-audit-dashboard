import { UndoBar } from 'lynn-ui';

const wrap = { maxWidth: 640 };

export function Default() {
  return (
    <div style={wrap}>
      <UndoBar message="Moved 12 conversations to Archive" onUndo={() => {}} onDismiss={() => {}} duration={0} />
    </div>
  );
}

export function CountingDown() {
  return (
    <div style={wrap}>
      <UndoBar message="Reassigned 8 callbacks to the Billing queue" onUndo={() => {}} onDismiss={() => {}} />
    </div>
  );
}

export function CustomLabel() {
  return (
    <div style={wrap}>
      <UndoBar message="Dismissed the repeat-call alert for Tier 1" undoLabel="Restore alert" onUndo={() => {}} duration={0} />
    </div>
  );
}
