import { useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { cx, useControllable, useField } from '../FormField/internal.js';
import { RadioGroupContext } from './context.js';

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
export function RadioGroup(props: RadioGroupProps) {
  const {
    children,
    value,
    defaultValue = null,
    onChange,
    name,
    orientation = 'vertical',
    disabled,
    invalid,
    required,
    ariaLabel,
    className,
    style,
  } = props;

  const field = useField();
  const generatedName = useId();
  const [current, setCurrent] = useControllable<string | null>(value, defaultValue, (next) => {
    if (next != null) onChange?.(next);
  });

  const ctx = {
    name: name ?? generatedName,
    value: current,
    select: (v: string) => setCurrent(v),
    disabled: disabled ?? field?.disabled ?? false,
    invalid: invalid ?? field?.invalid ?? false,
    required: required ?? field?.required ?? false,
  };

  return (
    <RadioGroupContext.Provider value={ctx}>
      <div
        role="radiogroup"
        className={cx('lynn-radio-group', `lynn-radio-group-${orientation}`, className)}
        style={style}
        aria-label={field ? undefined : ariaLabel}
        aria-labelledby={field ? field.labelId : undefined}
        aria-describedby={field?.describedBy}
        aria-required={ctx.required || undefined}
        aria-invalid={ctx.invalid || undefined}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}
