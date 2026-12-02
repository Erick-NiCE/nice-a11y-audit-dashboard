import type { CSSProperties, LabelHTMLAttributes, ReactNode } from 'react';
import { cx } from '../FormField/internal.js';

export interface LabelProps
  extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'children' | 'className' | 'style'> {
  children: ReactNode;
  /** id of the control this labels. Required for a click on the text to focus it. */
  htmlFor?: string;
  /** Adds the required asterisk. The asterisk is decorative; "(required)" is read out. */
  required?: boolean;
  /** Adds a muted "(optional)" suffix. Use it when most fields are required. */
  optional?: boolean;
  /** Renders a `<span>` instead of a `<label>`, for a group's legend text. */
  as?: 'label' | 'span';
  /** Dims the text. */
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * The text label for a form control.
 *
 * Usage: pair it with a control through `htmlFor`, or let `FormField` do the
 * pairing. Set `required` or `optional`, not both. Use `as="span"` with an `id`
 * for the visible name of a group (CheckboxGroup, RadioGroup) and point the
 * group's `aria-labelledby` at it.
 *
 * Don't: don't use it as a stand-in for a heading, and don't rely on the
 * asterisk alone to say a field is required: it is hidden from assistive
 * technology on purpose, the visually hidden "(required)" carries the meaning.
 */
export function Label(props: LabelProps) {
  const {
    children,
    htmlFor,
    required = false,
    optional = false,
    as = 'label',
    disabled = false,
    className,
    style,
    ...rest
  } = props;

  const classes = cx('lynn-label', disabled && 'lynn-label-disabled', className);
  const inner = (
    <>
      <span className="lynn-label-text">{children}</span>
      {required ? (
        <>
          <span className="lynn-label-asterisk" aria-hidden="true">
            *
          </span>
          <span className="lynn-visually-hidden"> (required)</span>
        </>
      ) : null}
      {optional && !required ? <span className="lynn-label-optional">(optional)</span> : null}
    </>
  );

  if (as === 'span') {
    return (
      <span className={classes} style={style} id={rest.id}>
        {inner}
      </span>
    );
  }
  return (
    <label className={classes} style={style} htmlFor={htmlFor} {...rest}>
      {inner}
    </label>
  );
}
