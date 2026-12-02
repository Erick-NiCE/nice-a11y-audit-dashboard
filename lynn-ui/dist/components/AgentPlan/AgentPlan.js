import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AiIconAlert, AiIconCheck, AiIconMinus } from '../AiLabel/aiIcons.js';
import { PulseDot } from '../PulseDot/PulseDot.js';
import { ProgressBar } from '../ProgressBar/ProgressBar.js';
const STATUS_WORD = {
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
export function AgentPlan(props) {
    const { steps, title = 'Plan', className, style } = props;
    const done = steps.filter((s) => s.status === 'done' || s.status === 'skipped').length;
    const failed = steps.some((s) => s.status === 'failed');
    const classes = ['lynn-ai-plan', 'lynn-ai-panel', className].filter(Boolean).join(' ');
    return (_jsxs("section", { className: classes, style: style, "aria-label": title, children: [_jsxs("header", { className: "lynn-ai-plan-head", children: [_jsx("h4", { className: "lynn-ai-plan-title", children: title }), _jsxs("span", { className: "lynn-ai-plan-summary", role: "status", children: [done, " of ", steps.length, " done", failed ? ', 1 failed' : ''] })] }), _jsx(ProgressBar, { value: done, max: Math.max(steps.length, 1), tone: failed ? 'coral' : 'blue', ariaLabel: `${title} progress` }), _jsx("ol", { className: "lynn-ai-plan-list", children: steps.map((s, i) => (_jsxs("li", { className: `lynn-ai-step lynn-ai-step-${s.status}`, "aria-current": s.status === 'active' ? 'step' : undefined, children: [_jsxs("span", { className: "lynn-ai-step-mark", "aria-hidden": "true", children: [s.status === 'done' ? _jsx(AiIconCheck, { size: 13 }) : null, s.status === 'failed' ? _jsx(AiIconAlert, { size: 13 }) : null, s.status === 'skipped' ? _jsx(AiIconMinus, { size: 13 }) : null, s.status === 'active' ? _jsx(PulseDot, { tone: "blue", size: 8 }) : null, s.status === 'pending' ? _jsx("span", { className: "lynn-ai-step-num", children: i + 1 }) : null] }), _jsxs("span", { className: "lynn-ai-step-text", children: [_jsx("span", { className: "lynn-ai-step-title", children: s.title }), s.detail ? _jsx("span", { className: "lynn-ai-step-detail", children: s.detail }) : null] }), _jsx("span", { className: "lynn-ai-step-status", children: STATUS_WORD[s.status] })] }, s.id))) })] }));
}
