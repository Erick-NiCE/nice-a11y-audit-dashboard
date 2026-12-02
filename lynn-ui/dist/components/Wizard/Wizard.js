import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '../Button/Button.js';
import { StepNumber } from '../StepNumber/StepNumber.js';
import { IconCheck } from '../../icons/icons.js';
import { cx, useControllable } from '../Overlay/overlayKit.js';
/**
 * A multi-step form flow: step list, one step's content, and Back, Next and
 * Finish controls.
 *
 * The step list is an ordered list of numbered discs (the same `StepNumber`
 * atom `Stepper` uses) with the current step marked `aria-current="step"`,
 * completed steps shown with a check, and text for every state so it never
 * rests on colour. When the step changes, focus moves to the step heading
 * and a polite live region announces "Step 2 of 4, Details". Each step may
 * `validate` before Next lets go of it; disabled steps are skipped.
 *
 * Usage: describe the flow as `steps` data and keep each step's fields in
 * your own form state (content stays mounted by default, so nothing is lost
 * between steps). Return `false` from `validate` to hold people on a step
 * with errors showing. `onFinish` fires from the last step's Finish button.
 * Use `allowJump="any"` for a flow where steps are independent.
 *
 * Don't: don't use it for a short form (a single `Panel` is enough) or for
 * five-plus steps without a reason to split; don't hide the reason a
 * validation failed (show errors on the step); don't use it as page
 * navigation. For a read-only numbered walkthrough use `Stepper`.
 */
export function Wizard(props) {
    const { steps, current: currentProp, defaultCurrent, onStepChange, onFinish, onCancel, allowJump = 'visited', keepMounted = true, finishing = false, labels, ariaLabel = 'Progress', className, style, } = props;
    const L = {
        back: labels?.back ?? 'Back',
        next: labels?.next ?? 'Next',
        finish: labels?.finish ?? 'Finish',
        cancel: labels?.cancel ?? 'Cancel',
    };
    const firstEnabled = steps.find((s) => !s.disabled)?.id ?? steps[0]?.id ?? '';
    const [currentId, setCurrentId] = useControllable(currentProp, defaultCurrent ?? firstEnabled, undefined);
    const [visited, setVisited] = useState(() => new Set([currentId]));
    const [completed, setCompleted] = useState(() => new Set());
    const [busy, setBusy] = useState(false);
    const headingRef = useRef(null);
    const moved = useRef(false);
    const baseId = useId();
    const index = Math.max(0, steps.findIndex((s) => s.id === currentId));
    const step = steps[index];
    const enabledIdx = steps.map((s, i) => (s.disabled ? -1 : i)).filter((i) => i >= 0);
    const position = enabledIdx.indexOf(index) + 1;
    const isFirst = enabledIdx[0] === index;
    const isLast = enabledIdx[enabledIdx.length - 1] === index;
    const goTo = (target) => {
        const next = steps[target];
        if (!next)
            return;
        moved.current = true;
        setVisited((v) => new Set(v).add(next.id));
        setCurrentId(next.id);
        onStepChange?.(next.id, target);
    };
    // Only a user-driven change moves focus, never the first render.
    useEffect(() => {
        if (moved.current) {
            headingRef.current?.focus({ preventScroll: false });
            moved.current = false;
        }
    }, [currentId]);
    const step_ = (dir) => {
        let i = index + dir;
        while (steps[i]?.disabled)
            i += dir;
        return i;
    };
    const validateCurrent = async () => {
        if (!step?.validate)
            return true;
        setBusy(true);
        try {
            return (await step.validate()) !== false;
        }
        finally {
            setBusy(false);
        }
    };
    const onNext = async () => {
        if (!(await validateCurrent()))
            return;
        setCompleted((c) => new Set(c).add(step.id));
        if (isLast) {
            setBusy(true);
            try {
                await onFinish?.();
            }
            finally {
                setBusy(false);
            }
            return;
        }
        goTo(step_(1));
    };
    const canJump = (i) => {
        const s = steps[i];
        if (s.disabled || allowJump === 'none')
            return false;
        return allowJump === 'any' || visited.has(s.id);
    };
    const statusOf = (i) => {
        if (i === index)
            return 'current';
        return completed.has(steps[i].id) ? 'complete' : 'upcoming';
    };
    const working = busy || finishing;
    return (_jsxs("div", { className: cx('lynn-wizard', className), style: style, children: [_jsx("ol", { className: "lynn-wizard-steps", "aria-label": ariaLabel, children: steps.map((s, i) => {
                    const status = statusOf(i);
                    const jumpable = canJump(i) && i !== index;
                    const inner = (_jsxs(_Fragment, { children: [_jsx(StepNumber, { n: status === 'complete' ? _jsx(IconCheck, { size: 14 }) : i + 1, size: "sm", fill: status === 'upcoming' ? 'tint' : status === 'complete' ? 'tint' : 'gradient', color: status === 'complete' ? 'emerald' : 'electric-blue' }), _jsxs("span", { className: "lynn-wizard-step-text", children: [_jsx("span", { className: "lynn-wizard-step-label", children: s.label }), s.description != null ? (_jsx("span", { className: "lynn-wizard-step-desc", children: s.description })) : null, s.optional ? _jsx("span", { className: "lynn-wizard-step-desc", children: "Optional" }) : null] }), _jsx("span", { className: "lynn-wizard-sr", children: status === 'complete' ? ', completed' : status === 'current' ? ', current step' : s.disabled ? ', unavailable' : '' })] }));
                    return (_jsx("li", { className: cx('lynn-wizard-step', `lynn-wizard-step-${status}`, s.disabled && 'lynn-wizard-step-disabled'), "aria-current": status === 'current' ? 'step' : undefined, children: jumpable ? (_jsx("button", { type: "button", className: "lynn-wizard-step-btn", onClick: () => goTo(i), children: inner })) : (_jsx("span", { className: "lynn-wizard-step-btn lynn-wizard-step-static", children: inner })) }, s.id));
                }) }), _jsx("div", { className: "lynn-wizard-live", role: "status", "aria-live": "polite", children: step ? `Step ${position} of ${enabledIdx.length}, ${typeof step.label === 'string' ? step.label : ''}` : '' }), _jsxs("div", { className: "lynn-wizard-panel", children: [_jsxs("h2", { ref: headingRef, className: "lynn-wizard-heading", id: `${baseId}-h`, tabIndex: -1, children: [_jsxs("span", { className: "lynn-wizard-count", children: ["Step ", position, " of ", enabledIdx.length] }), step?.label] }), steps.map((s, i) => i === index || keepMounted ? (_jsx("div", { role: "group", "aria-labelledby": `${baseId}-h`, className: "lynn-wizard-content", hidden: i !== index, children: s.content }, s.id)) : null)] }), _jsxs("div", { className: "lynn-wizard-footer", children: [onCancel ? (_jsx("div", { className: "lynn-wizard-cancel", children: _jsx(Button, { variant: "ghost", onClick: onCancel, disabled: working, children: L.cancel }) })) : null, _jsxs("div", { className: "lynn-wizard-nav", children: [_jsx(Button, { variant: "secondary", magnetic: false, onClick: () => goTo(step_(-1)), disabled: isFirst || working, children: L.back }), _jsx(Button, { variant: "primary", magnetic: false, onClick: onNext, loading: working, children: isLast ? L.finish : L.next })] })] })] }));
}
