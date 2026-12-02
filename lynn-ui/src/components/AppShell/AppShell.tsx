import { useCallback, useEffect, useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AppShellContext } from './shellContext.js';

export interface AppShellProps {
  /** The header: normally a `TopNav`. */
  topNav: ReactNode;
  /** Persona or role tabs under the header: normally `PersonaTabs`. */
  personaTabs?: ReactNode;
  /** The left rail: normally a `Sidebar`. */
  sidebar: ReactNode;
  /** The bar above the content: normally a `BreadcrumbBar`. */
  breadcrumb?: ReactNode;
  /** The page content. Rendered in the scrolling `main` landmark. */
  children: ReactNode;
  /** Rail starts collapsed to icons (wide viewports). Uncontrolled. */
  defaultCollapsed?: boolean;
  /** Controlled collapsed state of the rail. */
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Viewport width in px at and below which the rail becomes a drawer. Default 820. */
  drawerBreakpoint?: number;
  /** Accessible name of the drawer when it is open on a narrow screen. Default "Navigation". */
  drawerLabel?: string;
  /**
   * Fill the nearest positioned ancestor instead of the viewport. Use it to
   * show a shell inside a framed preview.
   */
  contained?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * The application frame: header, persona tabs, left rail, breadcrumb bar and
 * a scrolling content panel.
 *
 * Lynn-designed from the Agentic shell and Lyra's app-shell pattern, not yet
 * validated against product designs. The rail collapses to icons on wide
 * screens and turns into a modal drawer at phone and tablet widths (opened
 * from the header menu button, closed with Escape, the scrim or by choosing an
 * item; focus returns to the button). The content is the page's `main`
 * landmark, with a "Skip to content" link as the first tab stop.
 *
 * Usage: compose `TopNav` as `topNav`, `Sidebar` as `sidebar`, optionally
 * `PersonaTabs` and `BreadcrumbBar`. Mount one per page and let the content
 * panel scroll rather than the page.
 *
 * Don't: don't nest shells, and don't put a second `main` landmark inside
 * `children`. Don't wire your own hamburger: `TopNav` shows one by itself
 * inside the shell when the rail is a drawer.
 */
export function AppShell(props: AppShellProps) {
  const {
    topNav,
    personaTabs,
    sidebar,
    breadcrumb,
    children,
    defaultCollapsed = false,
    collapsed: collapsedProp,
    onCollapsedChange,
    drawerBreakpoint = 820,
    drawerLabel = 'Navigation',
    contained = false,
    className,
    style,
  } = props;

  const railId = useId();
  const mainId = `${railId}-main`;
  const [collapsedState, setCollapsedState] = useState(defaultCollapsed);
  const collapsed = collapsedProp ?? collapsedState;
  const setCollapsed = useCallback(
    (v: boolean) => {
      if (collapsedProp === undefined) setCollapsedState(v);
      onCollapsedChange?.(v);
    },
    [collapsedProp, onCollapsedChange]
  );

  const [drawer, setDrawer] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(`(max-width: ${drawerBreakpoint}px)`);
    const sync = () => {
      setDrawer(mq.matches);
      if (!mq.matches) setOpen(false);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [drawerBreakpoint]);

  // Drawer: Escape closes, and focus returns to the opener (the menu button).
  useEffect(() => {
    if (!drawer || !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        document.querySelector<HTMLElement>(`[aria-controls="${railId}"]`)?.focus();
      } else if (e.key === 'Tab') {
        // Keep focus inside the open drawer (it is a modal dialog).
        const nodes = Array.from(
          document.getElementById(railId)?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = document.activeElement as HTMLElement | null;
        const inside = nodes.includes(active as HTMLElement);
        if (!inside) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawer, open, railId]);

  // Move focus into the drawer when it opens.
  useEffect(() => {
    if (drawer && open) {
      document
        .getElementById(railId)
        ?.querySelector<HTMLElement>('a, button')
        ?.focus();
    }
  }, [drawer, open, railId]);

  const classes = [
    'lynn-appshell',
    collapsed && !drawer ? 'lynn-appshell-collapsed' : null,
    drawer ? 'lynn-appshell-drawer' : null,
    drawer && open ? 'lynn-appshell-open' : null,
    contained ? 'lynn-appshell-contained' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const ctx = { drawer, open, setOpen, collapsed: collapsed && !drawer, setCollapsed, railId };

  return (
    <AppShellContext.Provider value={ctx}>
      <div className={classes} style={style}>
        <a className="lynn-appshell-skip" href={`#${mainId}`}>
          Skip to content
        </a>
        <header className="lynn-appshell-header">{topNav}</header>
        {personaTabs ? <div className="lynn-appshell-personas">{personaTabs}</div> : null}
        <div className="lynn-appshell-body">
          <div
            id={railId}
            className="lynn-appshell-rail"
            role={drawer && open ? 'dialog' : undefined}
            aria-modal={drawer && open ? true : undefined}
            aria-label={drawer && open ? drawerLabel : undefined}
          >
            {sidebar}
          </div>
          {drawer && open ? (
            <div className="lynn-appshell-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
          ) : null}
          <div className="lynn-appshell-panel">
            {breadcrumb}
            <main id={mainId} className="lynn-appshell-main" tabIndex={-1}>
              {children}
            </main>
          </div>
        </div>
      </div>
    </AppShellContext.Provider>
  );
}
