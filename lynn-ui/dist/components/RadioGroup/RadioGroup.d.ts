import type { CSSProperties, ReactNode } from 'react';
export interface RadioGroupProps {
    /** The Radio children. */
    children: ReactNode;
    /** Controlled selected value. `null` means none selected. */
    value?: string | null;
    defaultValue?: string | null;
    /** Called with the new value. */
    onChange?: (value: string) => void;
    /** Shared `name`. One is generated when omitted. */
    name?: string;
    orientation?: 'vertical' | 'horizontal';
    disabled?: boolean;
    invalid?: boolean;
    required?: boolean;
    /** Accessible name when the group has no FormField label. */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A set of Radios where exactly one can be selected.
 *
 * Renders `role="radiogroup"`; the radios inside are native inputs that share
 * a `name`, so Tab enters the group once and the arrow keys move and select.
 *
 * Usage: `<FormField group label="Plan"><RadioGroup value={v} onChange={setV}>
 * <Radio value="free" label="Free" />...</RadioGroup></FormField>`. Preselect a
 * value: a radio group has no cleared state the user can get back to.
 *
 * Don't: don't hand children their own `checked`; the group owns it. Don't use
 * it for more than about six options, use `Select`.
 */
export declare function RadioGroup(props: RadioGroupProps): import("react").JSX.Element;
