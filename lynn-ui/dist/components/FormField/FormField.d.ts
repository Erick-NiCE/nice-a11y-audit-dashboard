import type { CSSProperties, ReactNode } from 'react';
import type { FieldContextValue } from './internal.js';
export type { FieldContextValue };
export interface FormFieldProps {
    /** Visible label. Required: every control needs a name. */
    label: ReactNode;
    /** The control. A function receives the wiring (`id`, `describedBy`, `invalid`...) for controls that are not Lynn inputs. */
    children: ReactNode | ((field: FieldContextValue) => ReactNode);
    /** Supporting text under the control. */
    help?: ReactNode;
    /** Validation message. Its presence marks the control invalid. */
    error?: ReactNode;
    /** Adds the asterisk and sets `required` on the control. */
    required?: boolean;
    /** Muted "(optional)" suffix on the label. */
    optional?: boolean;
    /** Disables the control and dims the label. */
    disabled?: boolean;
    /**
     * The control is a group (CheckboxGroup, RadioGroup, ToggleGroup, ChipGroup,
     * RangeSlider). The label becomes a `span` the group names itself by,
     * instead of a `<label for>`.
     */
    group?: boolean;
    /** Own id for the control. One is generated when omitted. */
    id?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Label, control, help text and error message as one unit, with the ids wired.
 *
 * Every Lynn input in this group reads the wiring from context, so
 * `<FormField label="Email"><Select .../></FormField>` needs no `id`,
 * `aria-describedby` or `aria-invalid` plumbing. The error line carries an
 * icon as well as coral text, so it never relies on color alone, and sits in a
 * polite live region so a message that appears is announced.
 *
 * Usage: wrap one control per FormField. Pass `group` for a control that is a
 * set (radios, checkboxes, chips). For a plain native `<input>` or a third
 * party control, pass a function child and spread the ids yourself.
 *
 * Don't: don't nest a FormField in another, and don't also give the inner
 * control its own `error` or label: the FormField owns both. Don't pass
 * `error=""` to mean valid; pass `undefined`.
 */
export declare function FormField(props: FormFieldProps): import("react").JSX.Element;
