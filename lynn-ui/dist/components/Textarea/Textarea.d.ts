import type { CSSProperties, TextareaHTMLAttributes } from 'react';
export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value' | 'defaultValue' | 'className' | 'style' | 'rows'> {
    /** Controlled text. */
    value?: string;
    defaultValue?: string;
    /** Called with the new text, not the event. */
    onChange?: (value: string) => void;
    /** Visible rows when empty. With `autosize` this is the minimum. */
    rows?: number;
    /** Grow with the content up to `maxRows`, then scroll. */
    autosize?: boolean;
    maxRows?: number;
    /** Show a character counter. With `maxLength` it reads "12 / 200". */
    counter?: boolean;
    invalid?: boolean;
    /** Let the user drag the corner. Ignored with `autosize`. */
    resizable?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * A multi-line text field.
 *
 * Usage: controlled with `value` and `onChange(text)`. `autosize` grows the box
 * as the user types (no scrollbar until `maxRows`). `counter` with `maxLength`
 * shows "n / max" and a polite live message when under 10% remains, so a
 * screen reader hears the limit approach without hearing every keystroke.
 *
 * Don't: don't set `maxLength` without `counter`, the browser silently drops the
 * extra characters and the user cannot tell why. Don't pass both `autosize` and
 * `resizable`, they fight over the height.
 */
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
