import type { CSSProperties, ReactNode } from 'react';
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
export declare function AgentPlan(props: AgentPlanProps): import("react").JSX.Element;
