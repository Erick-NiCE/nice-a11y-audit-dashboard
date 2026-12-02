import { useRef } from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';

export interface Persona {
  id: string;
  label: string;
  /** Optional leading icon node. */
  icon?: ReactNode;
  disabled?: boolean;
}

export interface PersonaTabsProps {
  personas: Persona[];
  /** Id of the selected persona. */
  value: string;
  onChange: (id: string) => void;
  /** Id of the panel these tabs control, if any. Adds `aria-controls`. */
  panelId?: string;
  /** Accessible name. Default "Persona". */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Role or persona tabs that sit under the app header and switch the whole
 * view (for example Supervisor, Analyst, Admin).
 *
 * Lynn-designed from the Agentic `PersonaTabs`, not yet validated against
 * product designs. A real `tablist`: one tab stop, Left and Right move and
 * select, Home and End jump to the ends. The selected tab carries an
 * underline as well as brighter text.
 *
 * Usage: place it as `AppShell`'s `personaTabs`, keep it to about five
 * personas, and point `panelId` at the content region it drives.
 *
 * Don't: don't use it for in-page sections (use `Tabs` or `TabPanels`) and
 * don't pass a `value` that matches no persona, which leaves no tab stop.
 */
export function PersonaTabs(props: PersonaTabsProps) {
  const { personas, value, onChange, panelId, ariaLabel = 'Persona', className, style } = props;
  const listRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabled = personas.filter((p) => !p.disabled);
    const cur = enabled.findIndex((p) => p.id === value);
    let next = -1;
    if (e.key === 'ArrowRight') next = (cur + 1) % enabled.length;
    else if (e.key === 'ArrowLeft') next = (cur - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = enabled.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const target = enabled[next];
    onChange(target.id);
    listRef.current?.querySelector<HTMLElement>(`[data-persona="${CSS.escape(target.id)}"]`)?.focus();
  };

  const classes = ['lynn-persona-tabs', className].filter(Boolean).join(' ');
  return (
    <div className={classes} style={style} role="tablist" aria-label={ariaLabel} ref={listRef} onKeyDown={onKeyDown}>
      {personas.map((p) => {
        const selected = p.id === value;
        return (
          <button
            key={p.id}
            type="button"
            role="tab"
            data-persona={p.id}
            className="lynn-persona-tab"
            aria-selected={selected}
            aria-controls={panelId}
            disabled={p.disabled}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(p.id)}
          >
            {p.icon ? <span className="lynn-persona-icon">{p.icon}</span> : null}
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
