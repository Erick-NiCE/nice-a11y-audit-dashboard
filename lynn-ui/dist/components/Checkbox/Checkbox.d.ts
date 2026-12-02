import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'checked' | 'defaultChecked' | 'className' | 'style' | 'size' | 'children'> {
    /** Controlled state. Omit it (and use `defaultChecked`) for uncontrolled. */
    checked?: boolean;
    defaultChecked?: boolean;
    /** Called with the state the box is moving to, not the event. */
    onChange?: (checked: boolean) => void;
    /** Visible label, clickable along with the box. */
    label?: ReactNode;
    /** Muted line under the label. */
    description?: ReactNode;
    /** Mixed state for a "select all" parent. Cleared visually by the next click. */
    indeterminate?: boolean;
    /** Coral border. Set by the surrounding FormField or CheckboxGroup when they have an error. */
    invalid?: boolean;
    /** Inside a CheckboxGroup: the value this box contributes to the group's array. */
    value?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A real `<input type="checkbox">`, restyled.
 *
 * Because the native input stays in the DOM (visually hidden, still focusable),
 * Space, form submission, `:checked` and the browser's own accessibility
 * semantics all work with no ARIA. The checkmark and the dash for the mixed
 * state are drawn icons, so state never depends on color alone.
 *
 * Usage: `<Checkbox label="Email me" checked={on} onChange={setOn} />`. Inside a
 * `CheckboxGroup`, give each box a `value` and leave `checked` off: the group
 * owns the array. For a "select all" parent, pass `indeterminate` when only some
 * children are on. Pass `ariaLabel`-style naming through `aria-label` when there
 * is no visible `label`.
 *
 * Don't: don't set `indeterminate` and expect it to be what the box submits: it
 * is a display state, `checked` is still the value. And don't use a Checkbox
 * for an instant on/off setting that applies immediately; that is a `Switch`.
 */
export declare const Checkbox: import("react").ForwardRefExoticComponent<CheckboxProps & import("react").RefAttributes<HTMLInputElement>>;
