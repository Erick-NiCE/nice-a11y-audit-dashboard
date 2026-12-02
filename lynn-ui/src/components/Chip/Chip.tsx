import { forwardRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
import { cx, IconX } from '../FormField/internal.js';

export interface ChipProps {
  /** The chip text. */
  children: ReactNode;
  /** Leading icon. */
  icon?: ReactNode;
  /**
   * Makes the chip a toggle button (`aria-pressed`). Pass `selected` with it.
   * Omit for a static label.
   */
  onSelectedChange?: (selected: boolean) => void;
  selected?: boolean;
  /** Shows an x button. Called when it is activated. */
  onRemove?: () => void;
  /** Label for the remove button. Defaults to "Remove <text>" when `children` is a string. */
  removeLabel?: string;
  /** Accent of the selected state and of the dot on a static chip. */
  tone?: AccentColor;
  size?: 'sm' | 'md';
  disabled?: boolean;
  /** Coral outline for an invalid tag (a bad email in a recipient list). */
  invalid?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * A compact token: a static tag, a selectable filter, a removable value, or both.
 *
 * Three real shapes: with no handlers it is a plain `<span>`; with
 * `onSelectedChange` the text becomes a toggle `<button aria-pressed>`; with
 * `onRemove` a separate named x button is appended. Selected chips show a check
 * as well as the fill, so state is not color alone.
 *
 * Usage: filters are `onSelectedChange` plus `selected`; recipients and tags are
 * `onRemove`. Prefer `ChipGroup` when there are several, it adds the group
 * semantics, single or multiple selection and focus hand-off after a removal.
 *
 * Don't: don't use a chip as a primary action (that is `Button`) or for status
 * (that is `Badge`). Don't make the remove button the only way to delete, offer
 * Backspace or a "clear all" in the surrounding UI too.
 */
export const Chip = forwardRef<HTMLSpanElement, ChipProps>(function Chip(props, ref) {
  const {
    children,
    icon,
    onSelectedChange,
    selected = false,
    onRemove,
    removeLabel,
    tone = 'blue',
    size = 'md',
    disabled = false,
    invalid = false,
    className,
    style,
  } = props;

  const selectable = onSelectedChange != null;
  const label = removeLabel ?? (typeof children === 'string' ? `Remove ${children}` : 'Remove');

  const content = (
    <>
      {selectable && selected ? (
        <span className="lynn-chip-check" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5l10 -10" />
          </svg>
        </span>
      ) : icon != null ? (
        <span className="lynn-chip-icon">{icon}</span>
      ) : null}
      <span className="lynn-chip-text">{children}</span>
    </>
  );

  return (
    <span
      ref={ref}
      className={cx(
        'lynn-chip',
        `lynn-chip-${size}`,
        `lynn-chip-tone-${tone}`,
        selectable && 'lynn-chip-selectable',
        selected && 'lynn-chip-selected',
        onRemove && 'lynn-chip-removable',
        invalid && 'lynn-chip-invalid',
        disabled && 'lynn-chip-disabled',
        className
      )}
      style={style}
    >
      {selectable ? (
        <button
          type="button"
          className="lynn-chip-main"
          aria-pressed={selected}
          disabled={disabled}
          onClick={() => onSelectedChange(!selected)}
        >
          {content}
        </button>
      ) : (
        <span className="lynn-chip-main lynn-chip-static">{content}</span>
      )}
      {onRemove ? (
        <button
          type="button"
          className="lynn-chip-remove"
          aria-label={label}
          disabled={disabled}
          onClick={onRemove}
        >
          <IconX size={12} />
        </button>
      ) : null}
    </span>
  );
});
