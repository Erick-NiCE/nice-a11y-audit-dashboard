import { createElement, useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { IconChevronDown } from '../../icons/icons.js';
import { cx, useControllable } from '../Overlay/overlayKit.js';

export type PanelVariant = 'outlined' | 'raised' | 'flat';
export type PanelHeadingLevel = 2 | 3 | 4 | 5 | 6;

export interface PanelProps {
  /** Header text. Without it (and without `actions`) there is no header. */
  title?: ReactNode;
  /** One line under the title. */
  description?: ReactNode;
  /** Controls on the right of the header. Stay clickable when collapsed. */
  actions?: ReactNode;
  children?: ReactNode;
  /** Pinned bar under the body, for Save and Cancel. */
  footer?: ReactNode;
  /** Adds a disclosure toggle to the header. Needs a `title`. */
  collapsible?: boolean;
  /** Controlled expanded state. */
  open?: boolean;
  /** Initial state when uncontrolled. Default true. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** `outlined` (default) hairline card, `raised` neumorphic, `flat` no chrome. */
  variant?: PanelVariant;
  /** Heading level of the title. Default 2. Pick the level that fits the page outline. */
  headingLevel?: PanelHeadingLevel;
  /** Remove body padding (a table or list that runs edge to edge). */
  flush?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * A titled content panel with an optional collapse.
 *
 * Header (title, description, actions), body and footer, in one bordered
 * surface. When `collapsible`, the title becomes a real button
 * (`aria-expanded`, `aria-controls`) and the body folds with a height
 * transition; the collapsed body is `inert` so nothing in it is reachable.
 * `actions` sit beside the toggle, never inside it, so they stay usable.
 *
 * Usage: group one topic of a form or settings page. Use `collapsible` for
 * secondary or advanced groups and start them closed with `defaultOpen={false}`.
 * Set `headingLevel` to fit the page's outline.
 *
 * Don't: don't nest collapsible panels more than one level, don't hide
 * required fields in a collapsed panel, and don't use it as the page
 * container; that is `PageHeader` plus layout. There is no single-open group
 * component: for a list where opening one panel closes the others, compose
 * `Panel`s with controlled `open` / `onOpenChange` state of your own.
 */
export function Panel(props: PanelProps) {
  const {
    title,
    description,
    actions,
    children,
    footer,
    collapsible = false,
    open: openProp,
    defaultOpen = true,
    onOpenChange,
    variant = 'outlined',
    headingLevel = 2,
    flush = false,
    className,
    style,
  } = props;

  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const bodyId = useId();
  const expanded = !collapsible || open;
  const hasHeader = title != null || actions != null;

  const heading =
    title != null
      ? createElement(
          `h${headingLevel}`,
          { className: 'lynn-panel-title' },
          collapsible ? (
            <button
              type="button"
              className="lynn-panel-toggle"
              aria-expanded={open}
              aria-controls={bodyId}
              onClick={() => setOpen(!open)}
            >
              <span className="lynn-panel-chevron" aria-hidden="true">
                <IconChevronDown size={16} />
              </span>
              <span>{title}</span>
            </button>
          ) : (
            title
          ),
        )
      : null;

  // `inert` is not in React 18's DOM typings; the attribute still reaches the DOM.
  const inertProps = expanded ? {} : ({ inert: '' } as Record<string, string>);

  return (
    <section
      className={cx(
        'lynn-panel',
        `lynn-panel-${variant}`,
        !expanded && 'lynn-panel-collapsed',
        className,
      )}
      style={style}
    >
      {hasHeader ? (
        <header className="lynn-panel-header">
          <div className="lynn-panel-heading">
            {heading}
            {description != null ? (
              <p className="lynn-panel-description">{description}</p>
            ) : null}
          </div>
          {actions != null ? <div className="lynn-panel-actions">{actions}</div> : null}
        </header>
      ) : null}
      <div
        id={bodyId}
        className="lynn-panel-collapse"
        data-open={expanded ? 'true' : 'false'}
        {...inertProps}
      >
        <div className="lynn-panel-collapse-inner">
          <div className={cx('lynn-panel-body', flush && 'lynn-panel-flush')}>{children}</div>
          {footer != null ? <footer className="lynn-panel-footer">{footer}</footer> : null}
        </div>
      </div>
    </section>
  );
}
