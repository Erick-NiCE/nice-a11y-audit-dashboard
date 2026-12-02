import { useEffect, useId, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AiIconShield } from '../AiLabel/aiIcons.js';
import { Badge } from '../Badge/Badge.js';
import { Button } from '../Button/Button.js';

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

const RISK: Record<ApprovalRisk, { label: string; tone: 'emerald' | 'blue' | 'coral' }> = {
  low: { label: 'Low risk', tone: 'emerald' },
  medium: { label: 'Medium risk', tone: 'blue' },
  high: { label: 'High risk', tone: 'coral' },
};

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
export function ApprovalGate(props: ApprovalGateProps) {
  const {
    title,
    description,
    details,
    risk,
    status = 'pending',
    onApprove,
    onReject,
    approveLabel = 'Approve',
    rejectLabel = 'Reject',
    busy = false,
    className,
    style,
  } = props;
  const titleId = useId();
  const rootRef = useRef<HTMLElement | null>(null);
  const outcomeRef = useRef<HTMLParagraphElement | null>(null);
  const prev = useRef<ApprovalStatus>(status);

  // When the person resolves the gate, the button they were on unmounts. Hand
  // focus to the outcome line so keyboard and screen reader users are not
  // dropped back to the top of the page.
  useEffect(() => {
    if (prev.current === 'pending' && status !== 'pending') {
      const active = document.activeElement;
      if (!active || active === document.body || rootRef.current?.contains(active)) {
        outcomeRef.current?.focus();
      }
    }
    prev.current = status;
  }, [status]);
  const classes = [
    'lynn-ai-gate',
    'lynn-ai-panel',
    `lynn-ai-gate-${status}`,
    risk ? `lynn-ai-gate-risk-${risk}` : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section ref={rootRef} className={classes} style={style} role="group" aria-labelledby={titleId}>
      <header className="lynn-ai-gate-head">
        <span className="lynn-ai-gate-icon" aria-hidden="true">
          <AiIconShield size={18} />
        </span>
        <div className="lynn-ai-gate-heading">
          <span className="lynn-ai-gate-kicker">Needs your approval</span>
          <h4 id={titleId} className="lynn-ai-gate-title">
            {title}
          </h4>
        </div>
        {risk ? (
          <Badge tone={RISK[risk].tone} bordered>
            {RISK[risk].label}
          </Badge>
        ) : null}
      </header>
      {description ? <p className="lynn-ai-gate-desc">{description}</p> : null}
      {details && details.length > 0 ? (
        <dl className="lynn-ai-gate-details">
          {details.map((d) => (
            <div key={d.label} className="lynn-ai-gate-detail">
              <dt>{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {status === 'pending' ? (
        <div className="lynn-ai-gate-actions">
          <Button variant="primary" magnetic={false} loading={busy} onClick={onApprove} className="lynn-ai-gate-btn">
            {approveLabel}
          </Button>
          <Button variant="secondary" disabled={busy} onClick={onReject} className="lynn-ai-gate-btn">
            {rejectLabel}
          </Button>
        </div>
      ) : null}
      <p ref={outcomeRef} tabIndex={-1} className="lynn-ai-gate-outcome" role="status">
        {status === 'approved' ? 'Approved. The agent is going ahead.' : null}
        {status === 'rejected' ? 'Rejected. The agent did not run this action.' : null}
      </p>
    </section>
  );
}
