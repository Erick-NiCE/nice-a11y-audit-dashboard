import { forwardRef, useCallback, useEffect, useId, useImperativeHandle, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  formatTime,
  localeUses12h,
  parseTimeText,
  timeToMinutes,
  toTime,
} from '../Calendar/dateUtils.js';
import { useControllable } from '../Calendar/useControllable.js';
import { ClockIcon } from '../Calendar/icons.js';
import { useFieldPopover } from '../DatePicker/fieldPopover.js';

export interface TimePickerProps {
  /** Visible label above the field. */
  label: string;
  /** Time as 24-hour `HH:mm`, whatever the display format. Controlled when provided. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** Minutes between suggested times in the list. */
  step?: number;
  /** Earliest allowed time, `HH:mm`. */
  min?: string;
  /** Latest allowed time, `HH:mm`. */
  max?: string;
  /** Force a 12-hour (true) or 24-hour (false) display. Defaults to the locale's. */
  hour12?: boolean;
  locale?: string;
  help?: string;
  error?: string;
  /** Mark the field invalid without a message, for composing into a group that shows its own. */
  invalid?: boolean;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * A time field with a list of suggested times.
 *
 * It is an ARIA combobox: the text input keeps focus, ArrowDown opens the list
 * and moves through it, Enter picks, Escape closes. Typing is forgiving
 * (`9`, `930`, `9:30 pm`, `21:05`) and commits on blur or Enter. The value is
 * always 24-hour `HH:mm`; `hour12` and `locale` only change how it reads.
 *
 * Usage: controlled with `value` and `onChange`, or uncontrolled with
 * `defaultValue`. `step` sets the list spacing (15, 30, 60); `min` and `max`
 * bound both the list and typed text, so business hours are two props. A
 * time that is not on the list is still valid if it is within bounds.
 *
 * Don't: don't pass a localized string like `"9:30 PM"` as `value`, only
 * `HH:mm`. Don't set `step` below 5 for a long window, the list becomes
 * hundreds of rows. It carries no timezone, use `DateTimePicker` with a
 * `timeZone` if the zone matters.
 */
export const TimePicker = forwardRef<HTMLInputElement, TimePickerProps>(function TimePicker(props, ref) {
  const {
    label,
    value,
    defaultValue = null,
    onChange,
    step = 30,
    min = '00:00',
    max = '23:59',
    hour12,
    locale,
    help,
    error,
    invalid: invalidProp,
    placeholder,
    disabled,
    required,
    name,
    id,
    className,
    style,
  } = props;

  const uid = useId();
  const inputId = id ?? `${uid}-input`;
  const listId = `${uid}-list`;
  const messageId = `${uid}-msg`;

  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

  const use12 = hour12 ?? localeUses12h(locale);
  const show = useCallback((t: string | null) => (t ? formatTime(t, locale, use12) : ''), [locale, use12]);

  const [time, setTime] = useControllable<string | null>(value, defaultValue, onChange);
  const [draft, setDraft] = useState(show(time));
  const [dirty, setDirty] = useState(false);
  const [bad, setBad] = useState<'format' | 'range' | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setDraft(show(time));
    setDirty(false);
  }, [time, show]);

  const focusInput = useCallback(() => inputRef.current?.focus(), []);
  const { open, setOpen, placement, popRef } = useFieldPopover(rootRef, focusInput);

  const options = useMemo(() => {
    const out: string[] = [];
    const lo = timeToMinutes(min);
    const hi = timeToMinutes(max);
    const s = Math.max(1, Math.floor(step));
    for (let m = lo; m <= hi && m < 1440; m += s) out.push(toTime(Math.floor(m / 60), m % 60));
    return out;
  }, [min, max, step]);

  const nearestIndex = useCallback(
    (t: string | null) => {
      if (!t || !options.length) return 0;
      const target = timeToMinutes(t);
      let best = 0;
      for (let i = 0; i < options.length; i++) {
        if (timeToMinutes(options[i]!) <= target) best = i;
      }
      return best;
    },
    [options],
  );

  const openList = () => {
    setActive(nearestIndex(time));
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const choose = (t: string) => {
    setBad(null);
    setDirty(false);
    setDraft(show(t));
    setTime(t);
    setOpen(false);
    focusInput();
  };

  const commit = () => {
    if (!dirty) return;
    if (draft.trim() === '') {
      setDirty(false);
      setBad(null);
      setTime(null);
      return;
    }
    const parsed = parseTimeText(draft);
    if (!parsed) {
      setBad('format');
      return;
    }
    const mins = timeToMinutes(parsed);
    if (mins < timeToMinutes(min) || mins > timeToMinutes(max)) {
      setBad('range');
      return;
    }
    setBad(null);
    setDirty(false);
    setDraft(show(parsed));
    setTime(parsed);
  };

  const example = show('09:30');
  const message =
    error ??
    (bad === 'format'
      ? `Enter a time like ${example}`
      : bad === 'range'
        ? `Pick a time between ${show(min)} and ${show(max)}`
        : undefined);
  const invalid = message != null || invalidProp === true;
  const activeId = open && options.length ? `${listId}-o${active}` : undefined;

  const classes = [
    'lynn-dtfield',
    'lynn-timepicker',
    invalid ? 'lynn-dtfield-invalid' : null,
    disabled ? 'lynn-dtfield-disabled' : null,
    open ? 'lynn-dtfield-open' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={rootRef}
      className={classes}
      style={style}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <label className="lynn-dtfield-label" htmlFor={inputId}>
        {label}
        {required ? <span className="lynn-dtfield-req" aria-hidden="true"> *</span> : null}
      </label>
      <div className="lynn-dtfield-box">
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          className="lynn-dtfield-input"
          type="text"
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={activeId}
          aria-invalid={invalid || undefined}
          aria-describedby={message != null || help ? messageId : undefined}
          disabled={disabled}
          required={required}
          placeholder={placeholder ?? example}
          value={draft}
          onChange={(event) => {
            setDirty(true);
            setDraft(event.target.value);
            const parsed = parseTimeText(event.target.value);
            if (parsed) setActive(nearestIndex(parsed));
          }}
          onBlur={commit}
          onKeyDown={(event) => {
            const last = options.length - 1;
            switch (event.key) {
              case 'ArrowDown':
                event.preventDefault();
                if (!open) openList();
                else setActive((i) => Math.min(last, i + 1));
                break;
              case 'ArrowUp':
                event.preventDefault();
                if (!open) openList();
                else setActive((i) => Math.max(0, i - 1));
                break;
              case 'Home':
                if (open) {
                  event.preventDefault();
                  setActive(0);
                }
                break;
              case 'End':
                if (open) {
                  event.preventDefault();
                  setActive(last);
                }
                break;
              case 'Enter':
                if (open && options[active] && !dirty) {
                  event.preventDefault();
                  choose(options[active]!);
                } else {
                  commit();
                  setOpen(false);
                }
                break;
              default:
            }
          }}
        />
        <button
          type="button"
          className="lynn-dtfield-btn"
          aria-label={open ? 'Close time list' : 'Choose time'}
          tabIndex={-1}
          disabled={disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            if (open) setOpen(false);
            else {
              focusInput();
              openList();
            }
          }}
        >
          <ClockIcon size={16} />
        </button>
      </div>
      {message != null || help ? (
        <p
          className={message != null ? 'lynn-dtfield-msg lynn-dtfield-msg-error' : 'lynn-dtfield-msg'}
          id={messageId}
        >
          {message ?? help}
        </p>
      ) : null}
      {open ? (
        <ul
          ref={(node) => {
            listRef.current = node;
            (popRef as { current: HTMLDivElement | null }).current = node as unknown as HTMLDivElement | null;
          }}
          id={listId}
          role="listbox"
          aria-label={label}
          className={`lynn-dtfield-pop lynn-dtfield-pop-${placement} lynn-timepicker-list`}
        >
          {options.length === 0 ? <li className="lynn-timepicker-empty">No times in range</li> : null}
          {options.map((opt, i) => (
            <li
              key={opt}
              id={`${listId}-o${i}`}
              data-i={i}
              role="option"
              aria-selected={opt === time}
              className={[
                'lynn-timepicker-opt',
                i === active ? 'lynn-timepicker-opt-active' : null,
                opt === time ? 'lynn-timepicker-opt-selected' : null,
              ]
                .filter(Boolean)
                .join(' ')}
              onMouseDown={(event) => event.preventDefault()}
              onMouseMove={() => active !== i && setActive(i)}
              onClick={() => choose(opt)}
            >
              {show(opt)}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
});
