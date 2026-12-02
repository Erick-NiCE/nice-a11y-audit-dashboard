import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'checked' | 'defaultChecked' | 'className' | 'style' | 'size' | 'children' | 'value'> {
    /** The value this option stands for. Required. */
    value: string;
    /** Visible label, clickable along with the dot. */
    label?: ReactNode;
    /** Muted line under the label. */
    description?: ReactNode;
    /** Standalone use only: controlled checked state. Inside a RadioGroup the group owns it. */
    checked?: boolean;
    /** Standalone use only: called when this radio becomes selected. */
    onChange?: (value: string) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * A real `<input type="radio">`, restyled.
 *
 * Radios that share a `name` get the browser's own arrow-key roving and a single
 * tab stop for free, which is why this is a native input and not a div with
 * `role="radio"`.
 *
 * Usage: use it inside a `RadioGroup`, which supplies `name`, the selected value
 * and the arrow-key behavior. Standalone (a custom layout) it needs `name`,
 * `checked` and `onChange` from you.
 *
 * Don't: don't use a Radio for a choice that can also be "none of these" without
 * an explicit "None" option, since a radio group cannot be cleared by the user.
 */
export declare const Radio: import("react").ForwardRefExoticComponent<RadioProps & import("react").RefAttributes<HTMLInputElement>>;
