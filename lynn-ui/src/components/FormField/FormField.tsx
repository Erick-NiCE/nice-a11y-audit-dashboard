import { useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Label } from '../Label/Label.js';
import { FieldContext, cx, IconAlertCircle } from './internal.js';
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
export function FormField(props: FormFieldProps) {
  const {
    label,
    children,
    help,
    error,
    required = false,
    optional = false,
    disabled = false,
    group = false,
    id,
    className,
    style,
  } = props;

  const generated = useId();
  const baseId = id ?? generated;
  const labelId = `${baseId}-label`;
  const helpId = `${baseId}-help`;
  const errorId = `${baseId}-error`;
  const hasError = error != null && error !== false;
  const describedBy =
    [help != null ? helpId : null, hasError ? errorId : null].filter(Boolean).join(' ') ||
    undefined;

  const field: FieldContextValue = {
    id: baseId,
    labelId,
    describedBy,
    invalid: hasError,
    required,
    disabled,
  };

  return (
    <FieldContext.Provider value={field}>
      <div
        className={cx('lynn-formfield', hasError && 'lynn-formfield-invalid', className)}
        style={style}
      >
        {group ? (
          <Label as="span" id={labelId} required={required} optional={optional} disabled={disabled}>
            {label}
          </Label>
        ) : (
          <Label htmlFor={baseId} required={required} optional={optional} disabled={disabled}>
            {label}
          </Label>
        )}
        <div className="lynn-formfield-control">
          {typeof children === 'function' ? children(field) : children}
        </div>
        {help != null ? (
          <p className="lynn-formfield-help" id={helpId}>
            {help}
          </p>
        ) : null}
        <div aria-live="polite" className="lynn-formfield-live">
          {hasError ? (
            <p className="lynn-formfield-error" id={errorId}>
              <IconAlertCircle size={14} className="lynn-formfield-error-icon" />
              <span>{error}</span>
            </p>
          ) : null}
        </div>
      </div>
    </FieldContext.Provider>
  );
}
