import type { CSSProperties, ReactNode } from 'react';
import { AiIconAlert, AiIconCheck, AiIconMinus } from '../AiLabel/aiIcons.js';
import { PulseDot } from '../PulseDot/PulseDot.js';
import { ProgressBar } from '../ProgressBar/ProgressBar.js';

export type PlanStepStatus = 'pending' | 'active' | 'done' | 'failed' | 'skipped';

export interface PlanStep {
  /** Stable id. */
  id: string;
  /** What the agent will do, as a short action. */
  title: string;
  /** One line of detail, shown under the title. */
  detail?: ReactNode;
  status: PlanStepStatus;
}

export interface AgentPlanProps {
  /** The steps, in order. */
  steps: PlanStep[];
  /** Heading. Defaults to "Plan". */
  title?: string;
  className?: string;
  style?: CSSProperties;
}

const STATUS_WORD: Record<PlanStepStatus, string> = {
  pending: 'Pending',
  active: 'In progress',
  done: 'Done',
  failed: 'Failed',
  skipped: 'Skipped',
};

/**
 * `lynn/ai/agent-plan`
 *
 * The plan an agent is following, with a progress bar and one row per step.
 * Lynn-designed, not yet validated against product designs: Agentic's
 * `Timeline` and `Stepper` show ordered steps only, with no progress or
 * failure state. (`Stepper` was not reused: its numbered card-per-step layout
 * is for documentation and is too tall for a live plan that updates in place.)
 *
 * It is an ordered list. Each step carries its status as a word that is
 * visible to everyone ("Done", "In progress") plus a glyph, never color
 * alone, and the active step is marked `aria-current="step"`. The summary
 * is a polite live region.
 *
 * Usage: show it once the agent has a plan, update each step's `status` as it
 * goes, and keep titles to a short action.
 *
 * Don't: reorder steps while the agent runs, or use it as a static how-to (use
 * `Stepper`).
 */
export function AgentPlan(props: AgentPlanProps) {
  const { steps, title = 'Plan', className, style } = props;
  const done = steps.filter((s) => s.status === 'done' || s.status === 'skipped').length;
  const failed = steps.some((s) => s.status === 'failed');
  const classes = ['lynn-ai-plan', 'lynn-ai-panel', className].filter(Boolean).join(' ');
  return (
    <section className={classes} style={style} aria-label={title}>
      <header className="lynn-ai-plan-head">
        <h4 className="lynn-ai-plan-title">{title}</h4>
        <span className="lynn-ai-plan-summary" role="status">
          {done} of {steps.length} done{failed ? ', 1 failed' : ''}
        </span>
      </header>
      <ProgressBar
        value={done}
        max={Math.max(steps.length, 1)}
        tone={failed ? 'coral' : 'blue'}
        ariaLabel={`${title} progress`}
      />
      <ol className="lynn-ai-plan-list">
        {steps.map((s, i) => (
          <li
            key={s.id}
            className={`lynn-ai-step lynn-ai-step-${s.status}`}
            aria-current={s.status === 'active' ? 'step' : undefined}
          >
            <span className="lynn-ai-step-mark" aria-hidden="true">
              {s.status === 'done' ? <AiIconCheck size={13} /> : null}
              {s.status === 'failed' ? <AiIconAlert size={13} /> : null}
              {s.status === 'skipped' ? <AiIconMinus size={13} /> : null}
              {s.status === 'active' ? <PulseDot tone="blue" size={8} /> : null}
              {s.status === 'pending' ? <span className="lynn-ai-step-num">{i + 1}</span> : null}
            </span>
            <span className="lynn-ai-step-text">
              <span className="lynn-ai-step-title">{s.title}</span>
              {s.detail ? <span className="lynn-ai-step-detail">{s.detail}</span> : null}
            </span>
            <span className="lynn-ai-step-status">{STATUS_WORD[s.status]}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
