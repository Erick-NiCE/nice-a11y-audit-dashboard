import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../Button/Button.js';
import { StepNumber } from '../StepNumber/StepNumber.js';
import { IconCheck } from '../../icons/icons.js';
import { cx, useControllable } from '../Overlay/overlayKit.js';

export interface WizardStep {
  /** Stable id. `current` and `onStepChange` use it. */
  id: string;
  /** Short name shown in the step list. */
  label: ReactNode;
  /** One line under the label in the step list. */
  description?: ReactNode;
  /** Marks the step as skippable (adds "Optional"). Does not change navigation. */
  optional?: boolean;
  /** Skipped by Next and Back and not reachable from the step list. */
  disabled?: boolean;
  /** The step's form or content. */
  content: ReactNode;
  /**
   * Runs before moving forward from this step. Return `false` (or a promise
   * of `false`) to stay and show your own errors. While a promise is pending
   * the Next button shows a spinner.
   */
  validate?: () => boolean | Promise<boolean>;
}

export type WizardJump = 'visited' | 'any' | 'none';

export interface WizardLabels {
  back?: string;
  next?: string;
  finish?: string;
  cancel?: string;
}

export interface WizardProps {
  steps: WizardStep[];
  /** Controlled current step id. */
  current?: string;
  /** Initial step id when uncontrolled. Default: the first enabled step. */
  defaultCurrent?: string;
  /** Called after the step changes, with the new id and index. */
  onStepChange?: (id: string, index: number) => void;
  /** Called by Finish on the last enabled step, after its `validate` passes. */
  onFinish?: () => void | Promise<void>;
  /** Adds a Cancel button. */
  onCancel?: () => void;
  /**
   * Which steps the list lets people jump to. `visited` (default) allows
   * steps already reached; `any` allows every enabled step; `none` makes the
   * list display-only so only Back and Next move.
   */
  allowJump?: WizardJump;
  /** Keep every step's content mounted (hidden) so field state survives. Default true. */
  keepMounted?: boolean;
  /** External busy flag for Finish (while you submit). */
  finishing?: boolean;
  labels?: WizardLabels;
  /** Accessible name of the step list. Default `Progress`. */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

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
export function Wizard(props: WizardProps) {
  const {
    steps,
    current: currentProp,
    defaultCurrent,
    onStepChange,
    onFinish,
    onCancel,
    allowJump = 'visited',
    keepMounted = true,
    finishing = false,
    labels,
    ariaLabel = 'Progress',
    className,
    style,
  } = props;

  const L = {
    back: labels?.back ?? 'Back',
    next: labels?.next ?? 'Next',
    finish: labels?.finish ?? 'Finish',
    cancel: labels?.cancel ?? 'Cancel',
  };

  const firstEnabled = steps.find((s) => !s.disabled)?.id ?? steps[0]?.id ?? '';
  const [currentId, setCurrentId] = useControllable<string>(
    currentProp,
    defaultCurrent ?? firstEnabled,
    undefined,
  );
  const [visited, setVisited] = useState<Set<string>>(() => new Set([currentId]));
  const [completed, setCompleted] = useState<Set<string>>(() => new Set());
  const [busy, setBusy] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const baseId = useId();

  const index = Math.max(0, steps.findIndex((s) => s.id === currentId));
  const step = steps[index];
  const enabledIdx = steps.map((s, i) => (s.disabled ? -1 : i)).filter((i) => i >= 0);
  const position = enabledIdx.indexOf(index) + 1;
  const isFirst = enabledIdx[0] === index;
  const isLast = enabledIdx[enabledIdx.length - 1] === index;

  const goTo = (target: number) => {
    const next = steps[target];
    if (!next) return;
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

  const step_ = (dir: 1 | -1) => {
    let i = index + dir;
    while (steps[i]?.disabled) i += dir;
    return i;
  };

  const validateCurrent = async (): Promise<boolean> => {
    if (!step?.validate) return true;
    setBusy(true);
    try {
      return (await step.validate()) !== false;
    } finally {
      setBusy(false);
    }
  };

  const onNext = async () => {
    if (!(await validateCurrent())) return;
    setCompleted((c) => new Set(c).add(step!.id));
    if (isLast) {
      setBusy(true);
      try {
        await onFinish?.();
      } finally {
        setBusy(false);
      }
      return;
    }
    goTo(step_(1));
  };

  const canJump = (i: number) => {
    const s = steps[i]!;
    if (s.disabled || allowJump === 'none') return false;
    return allowJump === 'any' || visited.has(s.id);
  };

  const statusOf = (i: number): 'complete' | 'current' | 'upcoming' => {
    if (i === index) return 'current';
    return completed.has(steps[i]!.id) ? 'complete' : 'upcoming';
  };

  const working = busy || finishing;

  return (
    <div className={cx('lynn-wizard', className)} style={style}>
      <ol className="lynn-wizard-steps" aria-label={ariaLabel}>
        {steps.map((s, i) => {
          const status = statusOf(i);
          const jumpable = canJump(i) && i !== index;
          const inner = (
            <>
              <StepNumber
                n={status === 'complete' ? <IconCheck size={14} /> : i + 1}
                size="sm"
                fill={status === 'upcoming' ? 'tint' : status === 'complete' ? 'tint' : 'gradient'}
                color={status === 'complete' ? 'emerald' : 'electric-blue'}
              />
              <span className="lynn-wizard-step-text">
                <span className="lynn-wizard-step-label">{s.label}</span>
                {s.description != null ? (
                  <span className="lynn-wizard-step-desc">{s.description}</span>
                ) : null}
                {s.optional ? <span className="lynn-wizard-step-desc">Optional</span> : null}
              </span>
              <span className="lynn-wizard-sr">
                {status === 'complete' ? ', completed' : status === 'current' ? ', current step' : s.disabled ? ', unavailable' : ''}
              </span>
            </>
          );
          return (
            <li
              key={s.id}
              className={cx(
                'lynn-wizard-step',
                `lynn-wizard-step-${status}`,
                s.disabled && 'lynn-wizard-step-disabled',
              )}
              aria-current={status === 'current' ? 'step' : undefined}
            >
              {jumpable ? (
                <button
                  type="button"
                  className="lynn-wizard-step-btn"
                  onClick={() => goTo(i)}
                >
                  {inner}
                </button>
              ) : (
                <span className="lynn-wizard-step-btn lynn-wizard-step-static">{inner}</span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="lynn-wizard-live" role="status" aria-live="polite">
        {step ? `Step ${position} of ${enabledIdx.length}, ${typeof step.label === 'string' ? step.label : ''}` : ''}
      </div>

      <div className="lynn-wizard-panel">
        <h2
          ref={headingRef}
          className="lynn-wizard-heading"
          id={`${baseId}-h`}
          tabIndex={-1}
        >
          <span className="lynn-wizard-count">
            Step {position} of {enabledIdx.length}
          </span>
          {step?.label}
        </h2>
        {steps.map((s, i) =>
          i === index || keepMounted ? (
            <div
              key={s.id}
              role="group"
              aria-labelledby={`${baseId}-h`}
              className="lynn-wizard-content"
              hidden={i !== index}
            >
              {s.content}
            </div>
          ) : null,
        )}
      </div>

      <div className="lynn-wizard-footer">
        {onCancel ? (
          <div className="lynn-wizard-cancel">
            <Button variant="ghost" onClick={onCancel} disabled={working}>
              {L.cancel}
            </Button>
          </div>
        ) : null}
        <div className="lynn-wizard-nav">
          <Button
            variant="secondary"
            magnetic={false}
            onClick={() => goTo(step_(-1))}
            disabled={isFirst || working}
          >
            {L.back}
          </Button>
          <Button
            variant="primary"
            magnetic={false}
            onClick={onNext}
            loading={working}
          >
            {isLast ? L.finish : L.next}
          </Button>
        </div>
      </div>
    </div>
  );
}
