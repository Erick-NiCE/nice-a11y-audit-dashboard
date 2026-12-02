import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { AiIconSend, AiIconStop } from '../AiLabel/aiIcons.js';

export interface AskScope {
  /** Value reported to `onScopeChange`. */
  id: string;
  /** Visible label, for example "All conversations". */
  label: string;
}

export interface AskBarProps {
  /** Controlled text. Omit with `defaultValue` for an uncontrolled bar. */
  value?: string;
  /** Initial text when uncontrolled. */
  defaultValue?: string;
  /** Called on every edit. */
  onChange?: (value: string) => void;
  /** Called with the text on Enter or the send button. Shift+Enter inserts a new line. */
  onSubmit: (value: string) => void;
  /** Called when the stop button is pressed while `streaming`. */
  onStop?: () => void;
  /** While true the send button becomes a stop button and submitting is blocked. */
  streaming?: boolean;
  /** Scope options. Omit to hide the selector. */
  scopes?: AskScope[];
  /** Selected scope id. */
  scope?: string;
  /** Called with the scope id when it changes. */
  onScopeChange?: (id: string) => void;
  /** Placeholder text. */
  placeholder?: string;
  /** Accessible label of the textarea. Defaults to "Ask". */
  label?: string;
  disabled?: boolean;
  /** Tallest the textarea grows before it scrolls, in px. */
  maxHeight?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/ask-bar`
 *
 * The Ask bar: an auto-growing textarea, an optional scope selector and a send
 * button that becomes stop while an answer streams. The ref reaches the
 * textarea.
 *
 * Usage: at the bottom of a conversation or on Home, paired with
 * `SuggestionChip`s. Enter sends, Shift+Enter adds a line, Escape while
 * streaming stops. Works controlled (`value` + `onChange`) or uncontrolled.
 *
 * Don't: enable send on empty text (it is disabled for you), or submit while
 * `streaming`: the bar blocks it and offers stop instead.
 */
export const AskBar = forwardRef<HTMLTextAreaElement, AskBarProps>(function AskBar(props, forwardedRef) {
  const {
    value,
    defaultValue = '',
    onChange,
    onSubmit,
    onStop,
    streaming = false,
    scopes,
    scope,
    onScopeChange,
    placeholder = 'Ask anything',
    label = 'Ask',
    disabled = false,
    maxHeight = 160,
    className,
    style,
  } = props;

  const [inner, setInner] = useState(defaultValue);
  const text = value ?? inner;
  const inputId = useId();
  const local = useRef<HTMLTextAreaElement | null>(null);

  const setRef = useCallback(
    (node: HTMLTextAreaElement | null) => {
      local.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  const fit = useCallback(() => {
    const el = local.current;
    if (!el || el.clientWidth === 0) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  }, [maxHeight]);

  // Refit on every edit, and again whenever the width changes (wrapping moves
  // with width, and the first layout can happen before the bar has one).
  useLayoutEffect(fit, [fit, text]);
  useEffect(() => {
    const el = local.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let width = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth !== width) {
        width = el.clientWidth;
        fit();
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [fit]);

  const canSend = text.trim().length > 0 && !streaming && !disabled;

  const send = () => {
    if (canSend) onSubmit(text);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    } else if (e.key === 'Escape' && streaming) {
      onStop?.();
    }
  };

  const classes = ['lynn-ai-askbar', className].filter(Boolean).join(' ');

  return (
    <form
      className={classes}
      style={style}
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
    >
      <label className="lynn-visually-hidden" htmlFor={inputId}>
        {label}
      </label>
      <textarea
        id={inputId}
        ref={setRef}
        className="lynn-ai-askbar-input"
        rows={1}
        value={text}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => {
          if (value === undefined) setInner(e.target.value);
          onChange?.(e.target.value);
        }}
        onKeyDown={onKeyDown}
      />
      <div className="lynn-ai-askbar-row">
        {scopes && scopes.length > 0 ? (
          <label className="lynn-ai-askbar-scope">
            <span className="lynn-visually-hidden">Scope</span>
            <select
              className="lynn-ai-askbar-select"
              value={scope}
              disabled={disabled}
              onChange={(e) => onScopeChange?.(e.target.value)}
            >
              {scopes.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <span />
        )}
        {streaming ? (
          <button
            type="button"
            className="lynn-ai-askbar-send lynn-ai-askbar-stop"
            aria-label="Stop generating"
            onClick={onStop}
          >
            <AiIconStop size={14} />
          </button>
        ) : (
          <button type="submit" className="lynn-ai-askbar-send" aria-label="Send" disabled={!canSend}>
            <AiIconSend size={16} />
          </button>
        )}
      </div>
    </form>
  );
});
