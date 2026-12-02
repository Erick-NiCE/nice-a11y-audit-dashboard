import type { CSSProperties, ReactNode } from 'react';

export interface SearchInputProps {
  value: string;
  /** Called with the field's new text, not the event. */
  onChange: (value: string) => void;
  placeholder?: string;
  /** Leading glyph. Defaults to `⌕`. */
  icon?: ReactNode;
  /**
   * Widens the field from 220px to 280px on focus, for a field sitting in a
   * nav row. Off by default, which gives a plain bar that fills its container.
   */
  expandOnFocus?: boolean;
  /** Accessible name. Needed whenever there is no visible label. */
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * The icon-prefixed search field.
 *
 * One field in two forms: a nav search that grows on focus, and a plain bar
 * that fills its container. The difference is the `expandOnFocus` flag.
 *
 * Usage: controlled, and `onChange` hands you the string rather than the
 * event, so `onChange={setQuery}` is the whole wiring. Leave `expandOnFocus`
 * off for a field that owns its row (a filter bar); turn it on only
 * for one sitting inside a nav, where the 220px-to-280px growth is the point.
 *
 * Don't: don't rely on the `ariaLabel` fallback - it defaults to
 * `placeholder`, so a decorative placeholder ("Search…") becomes the field's
 * whole accessible name; pass `ariaLabel` saying what is being searched. And
 * don't expect it to debounce or submit: it fires on every keystroke and has
 * no form, no Enter handling and no clear button.
 */
export function SearchInput(props: SearchInputProps) {
  const {
    value,
    onChange,
    placeholder = 'Search…',
    icon = '⌕',
    expandOnFocus = false,
    ariaLabel,
    disabled = false,
    className,
    style,
  } = props;

  const classes = [
    'lynn-search-input',
    expandOnFocus ? 'lynn-search-input-expanding' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      <span className="lynn-search-input-icon" aria-hidden="true">
        {icon}
      </span>
      <input
        className="lynn-search-input-field"
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
