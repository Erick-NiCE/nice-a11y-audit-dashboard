import { useState } from 'react';
import type { CSSProperties } from 'react';
import { ShellIcon } from '../AppShell/shellIcons.js';

export interface Crumb {
  label: string;
  /** Link target. The last crumb is the current page and is never a link. */
  href?: string;
}

export interface BreadcrumbProps {
  /** The trail, root first. The last crumb is the current page. */
  items: Crumb[];
  /**
   * Collapse the middle of a long trail behind an expander once it has more
   * than this many items. Default 4. The first and last two always stay.
   */
  maxItems?: number;
  /** Accessible name of the landmark. Default "Breadcrumb". */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * A breadcrumb trail: where this page sits in the hierarchy.
 *
 * Covers Lyra's Breadcrumb; Lynn-designed, not yet validated against product
 * designs. An ordered list in a `nav`, the last item marked
 * `aria-current="page"`, and long trails collapse their middle into a button
 * that reveals them (so every crumb stays reachable by keyboard).
 *
 * Usage: pass the whole trail root first, give every ancestor an `href`, and
 * leave the last crumb without one.
 *
 * Don't: don't use it as the page title, and don't make the trail the only way
 * to move around: it shows where you are, the sidebar is for navigation.
 */
export function Breadcrumb(props: BreadcrumbProps) {
  const { items, maxItems = 4, ariaLabel = 'Breadcrumb', className, style } = props;
  const [expanded, setExpanded] = useState(false);
  const collapse = !expanded && items.length > maxItems;
  const shown: (Crumb | 'more')[] = collapse
    ? [items[0], 'more', ...items.slice(-2)]
    : items;
  const classes = ['lynn-breadcrumb', className].filter(Boolean).join(' ');

  return (
    <nav className={classes} style={style} aria-label={ariaLabel}>
      <ol className="lynn-breadcrumb-list">
        {shown.map((c, i) => {
          const last = i === shown.length - 1;
          return (
            <li className="lynn-breadcrumb-li" key={c === 'more' ? 'more' : c.label + i}>
              {c === 'more' ? (
                <button
                  type="button"
                  className="lynn-breadcrumb-more"
                  aria-label={`Show ${items.length - 3} hidden levels`}
                  onClick={() => setExpanded(true)}
                >
                  <ShellIcon.Dots />
                </button>
              ) : last ? (
                <span className="lynn-breadcrumb-item lynn-breadcrumb-current" aria-current="page">
                  {c.label}
                </span>
              ) : c.href ? (
                <a className="lynn-breadcrumb-item" href={c.href}>
                  {c.label}
                </a>
              ) : (
                <span className="lynn-breadcrumb-item">{c.label}</span>
              )}
              {!last ? <ShellIcon.ChevronRight className="lynn-breadcrumb-sep" size={12} /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
