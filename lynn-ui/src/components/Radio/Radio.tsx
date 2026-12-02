import { forwardRef, useId } from 'react';
import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../FormField/internal.js';
import { useRadioGroup } from '../RadioGroup/context.js';

export interface RadioProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'onChange' | 'checked' | 'defaultChecked' | 'className' | 'style' | 'size' | 'children' | 'value'
  > {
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
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(props, ref) {
  const {
    value,
    label,
    description,
    checked,
    onChange,
    disabled,
    id,
    className,
    style,
    name,
    'aria-describedby': ariaDescribedBy,
    ...rest
  } = props;

  const group = useRadioGroup();
  const generated = useId();
  const inputId = id ?? generated;
  const descId = `${inputId}-desc`;

  const isDisabled = disabled ?? group?.disabled ?? false;
  const isChecked = group ? group.value === value : checked;
  const describedBy =
    [ariaDescribedBy, description != null ? descId : null].filter(Boolean).join(' ') || undefined;

  return (
    <label
      className={cx('lynn-radio', isDisabled && 'lynn-radio-disabled', group?.invalid && 'lynn-radio-invalid', className)}
      style={style}
      htmlFor={inputId}
    >
      <input
        {...rest}
        ref={ref}
        id={inputId}
        className="lynn-radio-input"
        type="radio"
        name={group ? group.name : name}
        value={value}
        disabled={isDisabled}
        required={group?.required}
        checked={isChecked}
        aria-describedby={describedBy}
        onChange={() => {
          group?.select(value);
          onChange?.(value);
        }}
      />
      <span className="lynn-radio-dot" aria-hidden="true" />
      {label != null || description != null ? (
        <span className="lynn-radio-text">
          {label != null ? <span className="lynn-radio-label">{label}</span> : null}
          {description != null ? (
            <span className="lynn-radio-desc" id={descId}>
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
  );
});
