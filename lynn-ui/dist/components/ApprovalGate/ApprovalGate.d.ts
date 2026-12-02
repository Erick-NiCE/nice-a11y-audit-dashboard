import type { CSSProperties, ReactNode } from 'react';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';
export type ApprovalRisk = 'low' | 'medium' | 'high';
export interface ApprovalDetail {
    /** What the value is, for example "Amount". */
    label: string;
    /** The value, for example "$42.00". */
    value: ReactNode;
}
export interface ApprovalGateProps {
    /** The action the agent wants to take, as a question ("Refund $42.00 to Dana Lee?"). */
    title: string;
    /** What happens if the person approves, in one or two sentences. */
    description?: ReactNode;
    /** The exact parameters of the action. Show what will really run. */
    details?: ApprovalDetail[];
    /** How consequential it is. Shown as a word in a badge, never by color alone. */
    risk?: ApprovalRisk;
    /** `pending` shows the buttons; `approved` and `rejected` replace them with the outcome. The caller owns it. */
    status?: ApprovalStatus;
    /** Called when the person presses Approve. */
    onApprove?: () => void;
    /** Called when the person presses Reject. */
    onReject?: () => void;
    /** Approve button label. Defaults to "Approve". */
    approveLabel?: string;
    /** Reject button label. Defaults to "Reject". */
    rejectLabel?: string;
    /** True while the approved action is running: Approve shows a spinner and both buttons are inert. */
    busy?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/approval-gate`
 *
 * A human confirms an agent action before it runs. Lynn-designed, not yet
 * validated against product designs: Agentic names this gap and has no design
 * for it.
 *
 * It never confirms by itself. There is no timeout, no default action and
 * nothing is pre-focused: the person must press Approve or Reject, both real
 * buttons reachable by Tab. The outcome is announced in a live region.
 *
 * Usage: put it in the conversation at the exact point the agent pauses. List
 * the real parameters in `details`, set `risk` honestly, and keep `status` in
 * your state: switch it to `approved` or `rejected` from the callbacks, and
 * use `busy` while the approved action runs.
 *
 * Don't: auto-approve on a timer or on Enter anywhere else on the page, hide
 * the parameters behind a summary, or use it for a low-stakes action the agent
 * could simply do and offer `UndoBar` for.
 */
export declare function ApprovalGate(props: ApprovalGateProps): import("react").JSX.Element;
