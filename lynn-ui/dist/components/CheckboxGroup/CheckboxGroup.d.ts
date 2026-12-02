import type { CSSProperties, ReactNode } from 'react';
export interface CheckboxGroupProps {
    /** The Checkbox children, each with a `value`. */
    children: ReactNode;
    /** Controlled array of checked values. */
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
    /** Shared `name` for form submission. */
    name?: string;
    /** Row or column. Column is the default and reads best for more than three. */
    orientation?: 'vertical' | 'horizontal';
    disabled?: boolean;
    invalid?: boolean;
    /** Accessible name when the group has no FormField label. */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A set of Checkboxes that share one array value.
 *
 * Renders `role="group"` named by the FormField label (or `ariaLabel`), so a
 * screen reader announces the set once and each box inside it by its own label.
 * Each child `Checkbox` reads its checked state and disabled/invalid flags from
 * the group, so the children stay one line each.
 *
 * Usage: `<FormField group label="Notify me by"><CheckboxGroup value={v}
 * onChange={setV}><Checkbox value="email" label="Email" />...</CheckboxGroup>
 * </FormField>`. A "select all" parent goes outside the group and sets
 * `indeterminate` from the array's length.
 *
 * Don't: don't give children `checked` or `onChange` inside a group, the group
 * ignores them; and don't use it for a single yes/no, that is one `Checkbox`.
 */
export declare function CheckboxGroup(props: CheckboxGroupProps): import("react").JSX.Element;
