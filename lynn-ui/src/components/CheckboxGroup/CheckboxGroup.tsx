import { useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { cx, useControllable, useField } from '../FormField/internal.js';
import { CheckboxGroupContext } from './context.js';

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
export function CheckboxGroup(props: CheckboxGroupProps) {
  const {
    children,
    value,
    defaultValue = [],
    onChange,
    name,
    orientation = 'vertical',
    disabled,
    invalid,
    ariaLabel,
    className,
    style,
  } = props;

  const field = useField();
  const generatedName = useId();
  const [current, setCurrent] = useControllable<string[]>(value, defaultValue, onChange);

  const ctx = {
    name: name ?? generatedName,
    value: current,
    toggle: (v: string, checked: boolean) =>
      setCurrent(checked ? [...current.filter((x) => x !== v), v] : current.filter((x) => x !== v)),
    disabled: disabled ?? field?.disabled ?? false,
    invalid: invalid ?? field?.invalid ?? false,
  };

  return (
    <CheckboxGroupContext.Provider value={ctx}>
      <div
        role="group"
        className={cx('lynn-checkbox-group', `lynn-checkbox-group-${orientation}`, className)}
        style={style}
        aria-label={field ? undefined : ariaLabel}
        aria-labelledby={field ? field.labelId : undefined}
        aria-describedby={field?.describedBy}
      >
        {children}
      </div>
    </CheckboxGroupContext.Provider>
  );
}
