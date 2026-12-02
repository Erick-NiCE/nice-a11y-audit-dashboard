import { useEffect, useState } from 'react';
import type { KeyboardEvent, Ref } from 'react';
import {
  compareIso,
  formatInputDate,
  localeDatePattern,
  parseLocaleDate,
} from '../Calendar/dateUtils.js';
import type { IsoDate } from '../Calendar/dateUtils.js';

export type DateProblem = 'format' | 'unavailable' | null;

export interface DateInputProps {
  value: IsoDate | null;
  /** Called with a valid, allowed day, or `null` when the text was cleared. */
  onCommit: (value: IsoDate | null) => void;
  /** Reports what is wrong with the typed text, or `null`. */
  onProblem?: (problem: DateProblem) => void;
  locale?: string;
  min?: IsoDate;
  max?: IsoDate;
  isDateDisabled?: (date: IsoDate) => boolean;
  id?: string;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  inputRef?: Ref<HTMLInputElement>;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

/**
 * Internal: a text input that shows a day in the locale's numeric order and
 * commits on blur or Enter. Not exported from the package.
 */
export function DateInput(props: DateInputProps) {
  const {
    value,
    onCommit,
    onProblem,
    locale,
    min,
    max,
    isDateDisabled,
    placeholder,
    inputRef,
    onKeyDown,
    describedBy,
    invalid,
    className,
    ...rest
  } = props;

  const [draft, setDraft] = useState(() => formatInputDate(value, locale));
  const [dirty, setDirty] = useState(false);

  // Follow outside changes (calendar pick, controlled reset) unless mid-edit.
  useEffect(() => {
    setDraft(formatInputDate(value, locale));
    setDirty(false);
  }, [value, locale]);

  const commit = () => {
    if (!dirty) return;
    if (draft.trim() === '') {
      setDirty(false);
      onProblem?.(null);
      onCommit(null);
      return;
    }
    const parsed = parseLocaleDate(draft, locale);
    if (!parsed) {
      onProblem?.('format');
      return; // keep the text so it can be fixed
    }
    const blocked =
      (min != null && compareIso(parsed, min) < 0) ||
      (max != null && compareIso(parsed, max) > 0) ||
      (isDateDisabled ? isDateDisabled(parsed) : false);
    if (blocked) {
      onProblem?.('unavailable');
      return;
    }
    onProblem?.(null);
    setDirty(false);
    setDraft(formatInputDate(parsed, locale));
    onCommit(parsed);
  };

  return (
    <input
      {...rest}
      ref={inputRef}
      className={['lynn-dtfield-input', className].filter(Boolean).join(' ')}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      value={draft}
      placeholder={placeholder ?? localeDatePattern(locale)}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      onChange={(event) => {
        setDirty(true);
        setDraft(event.target.value);
      }}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || (event.key === 'ArrowDown' && event.altKey)) commit();
        onKeyDown?.(event);
      }}
    />
  );
}
