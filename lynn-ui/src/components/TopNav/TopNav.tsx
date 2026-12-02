import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { ShellIcon } from '../AppShell/shellIcons.js';
import { useAppShell } from '../AppShell/shellContext.js';

export interface TopNavApp {
  id: string;
  label: string;
  /** Link target. Omit to render a button and use `onAppChange`. */
  href?: string;
  /** Short description under the label. */
  description?: string;
}

export interface TopNavProps {
  /** Product name beside the mark. */
  productName: string;
  /** Replaces the default mark. */
  logo?: ReactNode;
  /** Apps listed in the app switcher. Omit to hide the switcher. */
  apps?: TopNavApp[];
  /** Id of the current app (marked with a check). */
  currentApp?: string;
  onAppChange?: (id: string) => void;
  /** Slot for a version or release switcher, for example a `Dropdown` or a `Badge`. */
  versionSlot?: ReactNode;
  /** Slot at the start of the right cluster, for example a search field. */
  children?: ReactNode;
  /** Show the help button and handle it. Omit to hide. */
  onHelpClick?: () => void;
  /** Unread count on the bell. 0 hides the badge. */
  notificationCount?: number;
  /** Show the bell and handle it. Omit to hide. */
  onNotificationsClick?: () => void;
  /** Slot for the user menu (an avatar-trigger `Menu` or `Dropdown`). Replaces the default avatar button. */
  userSlot?: ReactNode;
  /** Initials for the default user button. */
  initials?: string;
  /** Full name for the default user button's accessible name. */
  userName?: string;
  onUserClick?: () => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * The application header: menu button (in a shell on narrow screens), product
 * mark and name, app switcher, version slot, and the right-hand cluster of
 * help, notifications with a count, and the user menu slot.
 *
 * Lynn-designed from the Agentic `TopNav`, not yet validated against product
 * designs. Every icon-only control has an accessible name; the notification
 * count is part of the bell's name ("Notifications, 3 unread").
 *
 * Usage: place it as `AppShell`'s `topNav`. Pass `apps` for the switcher and
 * put the version control in `versionSlot`. Hand the user menu to `userSlot`
 * (a `Dropdown` or your own menu), or use `initials` with `onUserClick`.
 *
 * Don't: don't put page-level actions here (they belong in the page header),
 * and don't render a second `TopNav` on a page. Without an `AppShell` the menu
 * button never appears.
 */
export function TopNav(props: TopNavProps) {
  const {
    productName,
    logo,
    apps,
    currentApp,
    onAppChange,
    versionSlot,
    children,
    onHelpClick,
    notificationCount = 0,
    onNotificationsClick,
    userSlot,
    initials,
    userName = 'Account',
    onUserClick,
    className,
    style,
  } = props;

  const shell = useAppShell();
  const [appsOpen, setAppsOpen] = useState(false);
  const appsRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!appsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!appsRef.current?.contains(e.target as Node)) setAppsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAppsOpen(false);
        appsRef.current?.querySelector<HTMLElement>('.lynn-topnav-apps-btn')?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [appsOpen]);

  const classes = ['lynn-topnav', className].filter(Boolean).join(' ');
  const bellName =
    notificationCount > 0
      ? `Notifications, ${notificationCount} unread`
      : 'Notifications';

  return (
    <div className={classes} style={style}>
      {shell?.drawer ? (
        <button
          type="button"
          className="lynn-topnav-icon lynn-topnav-menu"
          aria-label="Open navigation"
          aria-expanded={shell.open}
          aria-controls={shell.railId}
          onClick={() => shell.setOpen(!shell.open)}
        >
          <ShellIcon.Menu />
        </button>
      ) : null}
      <div className="lynn-topnav-brand">
        {logo ?? <span className="lynn-topnav-mark" aria-hidden="true" />}
        <span className="lynn-topnav-name">{productName}</span>
      </div>
      {apps && apps.length > 0 ? (
        <div className="lynn-topnav-apps" ref={appsRef}>
          <button
            type="button"
            className="lynn-topnav-icon lynn-topnav-apps-btn"
            aria-label="Switch app"
            aria-expanded={appsOpen}
            aria-controls={panelId}
            onClick={() => setAppsOpen((o) => !o)}
          >
            <ShellIcon.Apps />
          </button>
          {appsOpen ? (
            <ul id={panelId} className="lynn-topnav-apps-panel" aria-label="Apps">
              {apps.map((a) => {
                const inner = (
                  <>
                    <span className="lynn-topnav-app-text">
                      <span className="lynn-topnav-app-label">{a.label}</span>
                      {a.description ? (
                        <span className="lynn-topnav-app-desc">{a.description}</span>
                      ) : null}
                    </span>
                    {a.id === currentApp ? <ShellIcon.Check size={14} /> : null}
                  </>
                );
                return (
                  <li key={a.id}>
                    {a.href ? (
                      <a
                        className="lynn-topnav-app"
                        href={a.href}
                        aria-current={a.id === currentApp ? 'true' : undefined}
                      >
                        {inner}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="lynn-topnav-app"
                        aria-current={a.id === currentApp ? 'true' : undefined}
                        onClick={() => {
                          onAppChange?.(a.id);
                          setAppsOpen(false);
                        }}
                      >
                        {inner}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      ) : null}
      {versionSlot ? <div className="lynn-topnav-version">{versionSlot}</div> : null}
      <div className="lynn-topnav-spacer" />
      <div className="lynn-topnav-right">
        {children}
        {onHelpClick ? (
          <button type="button" className="lynn-topnav-icon" aria-label="Help" onClick={onHelpClick}>
            <ShellIcon.Help />
          </button>
        ) : null}
        {onNotificationsClick ? (
          <button type="button" className="lynn-topnav-icon lynn-topnav-bell" aria-label={bellName} onClick={onNotificationsClick}>
            <ShellIcon.Bell />
            {notificationCount > 0 ? (
              <span className="lynn-topnav-count" aria-hidden="true">
                {notificationCount > 99 ? '99+' : notificationCount}
              </span>
            ) : null}
          </button>
        ) : null}
        {userSlot ??
          (initials ? (
            <button type="button" className="lynn-topnav-user" aria-label={userName} onClick={onUserClick}>
              {initials}
            </button>
          ) : null)}
      </div>
    </div>
  );
}
