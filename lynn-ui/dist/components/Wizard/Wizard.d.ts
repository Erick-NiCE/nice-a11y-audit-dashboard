import type { CSSProperties, ReactNode } from 'react';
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
export declare function Wizard(props: WizardProps): import("react").JSX.Element;
