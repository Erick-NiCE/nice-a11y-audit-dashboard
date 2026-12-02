import { forwardRef, useEffect, useId, useRef } from 'react';
import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
import { IconCheck } from '../../icons/icons.js';
import { cx, IconMinus, mergeRefs, useField } from '../FormField/internal.js';
import { useCheckboxGroup } from '../CheckboxGroup/context.js';

export interface CheckboxProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'onChange' | 'checked' | 'defaultChecked' | 'className' | 'style' | 'size' | 'children'
  > {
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
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(props, ref) {
  const {
    checked,
    defaultChecked,
    onChange,
    label,
    description,
    indeterminate = false,
    invalid,
    value,
    disabled,
    id,
    className,
    style,
    name,
    required,
    'aria-describedby': ariaDescribedBy,
    ...rest
  } = props;

  const field = useField();
  const group = useCheckboxGroup();
  const generated = useId();
  const inputId = id ?? generated;
  const descId = `${inputId}-desc`;
  const inputRef = useRef<HTMLInputElement>(null);

  const inGroup = group != null && value !== undefined;
  const isDisabled = disabled ?? (inGroup ? group.disabled : false);
  const isInvalid = invalid ?? (inGroup ? group.invalid : false);
  const isChecked = inGroup ? group.value.includes(value) : checked;

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate, isChecked]);

  const describedBy =
    [ariaDescribedBy, description != null ? descId : null].filter(Boolean).join(' ') || undefined;

  return (
    <label
      className={cx(
        'lynn-checkbox',
        isDisabled && 'lynn-checkbox-disabled',
        isInvalid && 'lynn-checkbox-invalid',
        className
      )}
      style={style}
      htmlFor={inputId}
    >
      <input
        {...rest}
        ref={mergeRefs(ref, inputRef)}
        id={inputId}
        className="lynn-checkbox-input"
        type="checkbox"
        name={inGroup ? group.name : name}
        value={value}
        disabled={isDisabled}
        required={required ?? (inGroup ? undefined : field?.required)}
        checked={isChecked}
        defaultChecked={isChecked === undefined ? defaultChecked : undefined}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
        onChange={(event) => {
          const next = event.target.checked;
          if (inGroup) group.toggle(value, next);
          onChange?.(next);
        }}
      />
      <span className="lynn-checkbox-box" aria-hidden="true">
        <IconCheck size={12} className="lynn-checkbox-tick" />
        <IconMinus size={12} className="lynn-checkbox-dash" />
      </span>
      {label != null || description != null ? (
        <span className="lynn-checkbox-text">
          {label != null ? <span className="lynn-checkbox-label">{label}</span> : null}
          {description != null ? (
            <span className="lynn-checkbox-desc" id={descId}>
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
  );
});
