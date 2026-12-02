import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
import { ShellIcon } from '../AppShell/shellIcons.js';
import { useAppShell } from '../AppShell/shellContext.js';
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
export function TopNav(props) {
    const { productName, logo, apps, currentApp, onAppChange, versionSlot, children, onHelpClick, notificationCount = 0, onNotificationsClick, userSlot, initials, userName = 'Account', onUserClick, className, style, } = props;
    const shell = useAppShell();
    const [appsOpen, setAppsOpen] = useState(false);
    const appsRef = useRef(null);
    const panelId = useId();
    useEffect(() => {
        if (!appsOpen)
            return;
        const onDown = (e) => {
            if (!appsRef.current?.contains(e.target))
                setAppsOpen(false);
        };
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setAppsOpen(false);
                appsRef.current?.querySelector('.lynn-topnav-apps-btn')?.focus();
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
    const bellName = notificationCount > 0
        ? `Notifications, ${notificationCount} unread`
        : 'Notifications';
    return (_jsxs("div", { className: classes, style: style, children: [shell?.drawer ? (_jsx("button", { type: "button", className: "lynn-topnav-icon lynn-topnav-menu", "aria-label": "Open navigation", "aria-expanded": shell.open, "aria-controls": shell.railId, onClick: () => shell.setOpen(!shell.open), children: _jsx(ShellIcon.Menu, {}) })) : null, _jsxs("div", { className: "lynn-topnav-brand", children: [logo ?? _jsx("span", { className: "lynn-topnav-mark", "aria-hidden": "true" }), _jsx("span", { className: "lynn-topnav-name", children: productName })] }), apps && apps.length > 0 ? (_jsxs("div", { className: "lynn-topnav-apps", ref: appsRef, children: [_jsx("button", { type: "button", className: "lynn-topnav-icon lynn-topnav-apps-btn", "aria-label": "Switch app", "aria-expanded": appsOpen, "aria-controls": panelId, onClick: () => setAppsOpen((o) => !o), children: _jsx(ShellIcon.Apps, {}) }), appsOpen ? (_jsx("ul", { id: panelId, className: "lynn-topnav-apps-panel", "aria-label": "Apps", children: apps.map((a) => {
                            const inner = (_jsxs(_Fragment, { children: [_jsxs("span", { className: "lynn-topnav-app-text", children: [_jsx("span", { className: "lynn-topnav-app-label", children: a.label }), a.description ? (_jsx("span", { className: "lynn-topnav-app-desc", children: a.description })) : null] }), a.id === currentApp ? _jsx(ShellIcon.Check, { size: 14 }) : null] }));
                            return (_jsx("li", { children: a.href ? (_jsx("a", { className: "lynn-topnav-app", href: a.href, "aria-current": a.id === currentApp ? 'true' : undefined, children: inner })) : (_jsx("button", { type: "button", className: "lynn-topnav-app", "aria-current": a.id === currentApp ? 'true' : undefined, onClick: () => {
                                        onAppChange?.(a.id);
                                        setAppsOpen(false);
                                    }, children: inner })) }, a.id));
                        }) })) : null] })) : null, versionSlot ? _jsx("div", { className: "lynn-topnav-version", children: versionSlot }) : null, _jsx("div", { className: "lynn-topnav-spacer" }), _jsxs("div", { className: "lynn-topnav-right", children: [children, onHelpClick ? (_jsx("button", { type: "button", className: "lynn-topnav-icon", "aria-label": "Help", onClick: onHelpClick, children: _jsx(ShellIcon.Help, {}) })) : null, onNotificationsClick ? (_jsxs("button", { type: "button", className: "lynn-topnav-icon lynn-topnav-bell", "aria-label": bellName, onClick: onNotificationsClick, children: [_jsx(ShellIcon.Bell, {}), notificationCount > 0 ? (_jsx("span", { className: "lynn-topnav-count", "aria-hidden": "true", children: notificationCount > 99 ? '99+' : notificationCount })) : null] })) : null, userSlot ??
                        (initials ? (_jsx("button", { type: "button", className: "lynn-topnav-user", "aria-label": userName, onClick: onUserClick, children: initials })) : null)] })] }));
}
