import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { Icon, SRC, cx } from './internal.js';
import { CountBadge } from './data.js';
function Item({ item, onSelect, depth }) {
    const [open, setOpen] = useState(!!item.defaultOpen);
    const hasKids = !!item.children?.length;
    const inner = (_jsxs(_Fragment, { children: [item.icon ? _jsx(Icon, { name: item.icon, size: 16 }) : _jsx("span", { className: "ag-side__nogly" }), _jsx("span", { className: "ag-side__label", children: item.label }), hasKids ? _jsx(Icon, { name: open ? 'chevron-down' : 'chevron-right', size: 14 }) : null] }));
    const common = { className: cx('ag-side__item', item.active && 'is-active'), 'aria-current': item.active ? 'page' : undefined };
    return (_jsxs("li", { className: "ag-side__li", style: { ['--ag-depth']: depth }, children: [hasKids ? (_jsx("button", { type: "button", ...common, "aria-expanded": open, onClick: () => setOpen((o) => !o), children: inner })) : item.href ? (_jsx("a", { ...common, href: item.href, onClick: () => onSelect?.(item.id), children: inner })) : (_jsx("button", { type: "button", ...common, onClick: () => onSelect?.(item.id), children: inner })), hasKids && open ? _jsx("ul", { className: "ag-side__sub", children: item.children.map((c) => _jsx(Item, { item: c, onSelect: onSelect, depth: depth + 1 }, c.id)) }) : null] }));
}
/**
 * The left navigation: sections, collapsible subtrees, saved artifacts and shared-with-me.
 *
 * Usage: pass sections that match the active persona; the caller marks `active`.
 *
 * Don't: nest deeper than two levels or put actions (create, delete) in it.
 */
export function Sidebar({ sections, savedArtifacts, sharedWithMe, onSelect, ariaLabel = 'Primary', className, style }) {
    const groups = [...sections];
    if (savedArtifacts?.length)
        groups.push({ id: 'saved', label: 'Saved artifacts', items: savedArtifacts });
    if (sharedWithMe?.length)
        groups.push({ id: 'shared', label: 'Shared with me', items: sharedWithMe });
    return (_jsx("nav", { ...SRC, className: cx('ag-side', className), style: style, "aria-label": ariaLabel, children: groups.map((g) => (_jsxs("div", { className: "ag-side__group", children: [g.label ? _jsx("h2", { className: "ag-side__heading", children: g.label }) : null, _jsx("ul", { className: "ag-side__list", children: g.items.map((i) => _jsx(Item, { item: i, onSelect: onSelect, depth: 0 }, i.id)) })] }, g.id))) }));
}
/** The NiCE-style product mark placeholder used by {@link TopNav} when no `logo` is given. */
function Mark() {
    return _jsx("span", { className: "ag-top__mark", "aria-hidden": "true", children: _jsx(Icon, { name: "sparkle", size: 16 }) });
}
/**
 * The top bar: product mark, app switcher, release switcher, help, notifications and avatar.
 *
 * Usage: first element of `AppShell`; exactly one per page.
 *
 * Don't: add more icon buttons than these, or put page-level actions here.
 */
export function TopNav({ productName, logo, release, onReleaseClick, onAppsClick, onHelpClick, notificationCount = 0, onNotificationsClick, initials = 'AB', userName = 'Account', onUserClick, className, style }) {
    return (_jsxs("header", { ...SRC, className: cx('ag-top', className), style: style, children: [_jsxs("div", { className: "ag-top__brand", children: [logo ?? _jsx(Mark, {}), _jsx("span", { className: "ag-top__name", children: productName }), release ? _jsxs("button", { type: "button", className: "ag-top__release", onClick: onReleaseClick, children: [release, _jsx(Icon, { name: "chevron-down", size: 14 })] }) : null] }), _jsxs("div", { className: "ag-top__tools", children: [_jsx("button", { type: "button", className: "ag-iconbtn ag-iconbtn--lg", "aria-label": "Help", onClick: onHelpClick, children: _jsx(Icon, { name: "help", size: 18 }) }), _jsx("button", { type: "button", className: "ag-iconbtn ag-iconbtn--lg", "aria-label": "Apps", onClick: onAppsClick, children: _jsx(Icon, { name: "apps", size: 18 }) }), _jsxs("button", { type: "button", className: "ag-iconbtn ag-iconbtn--lg ag-top__bell", "aria-label": notificationCount ? `Notifications, ${notificationCount} unread` : 'Notifications', onClick: onNotificationsClick, children: [_jsx(Icon, { name: "bell", size: 18 }), notificationCount > 0 ? _jsx(CountBadge, { className: "ag-top__badge", tone: "critical", count: notificationCount }) : null] }), _jsx("button", { type: "button", className: "ag-top__avatar", "aria-label": userName, onClick: onUserClick, children: initials })] })] }));
}
/**
 * The breadcrumb trail with the page-level Ask button on the right.
 *
 * Usage: directly under `TopNav`; Ask opens the conversation scoped to the current page.
 *
 * Don't: use it as a page title or put other actions beside Ask.
 */
export function BreadcrumbBar({ items, onAsk, askLabel = 'Ask', className, style }) {
    return (_jsxs("div", { ...SRC, className: cx('ag-crumbs', className), style: style, children: [_jsx("nav", { "aria-label": "Breadcrumb", children: _jsx("ol", { className: "ag-crumbs__list", children: items.map((c, i) => {
                        const last = i === items.length - 1;
                        return (_jsxs("li", { className: "ag-crumbs__li", children: [last || !c.href ? _jsx("span", { "aria-current": last ? 'page' : undefined, className: cx('ag-crumbs__item', last && 'is-current'), children: c.label }) : _jsx("a", { className: "ag-crumbs__item", href: c.href, children: c.label }), !last ? _jsx(Icon, { name: "chevron-right", size: 12 }) : null] }, c.label));
                    }) }) }), onAsk ? _jsxs("button", { type: "button", className: "ag-btn ag-btn--ai", onClick: onAsk, children: [_jsx(Icon, { name: "sparkle", size: 14 }), askLabel] }) : null] }));
}
/**
 * Persona tabs: choosing a persona changes the navigation the sidebar shows.
 *
 * Usage: in the shell above the sidebar; keep it to five or fewer.
 *
 * Don't: use it for page-level tabs (use `PageTabs`).
 */
export function PersonaTabs({ personas, value, onChange, className, style }) {
    const ref = useRef(null);
    const key = (e, i) => {
        const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (n === null)
            return;
        e.preventDefault();
        const idx = (n + personas.length) % personas.length;
        onChange(personas[idx].id);
        ref.current?.children[idx]?.focus();
    };
    return (_jsx("div", { ...SRC, ref: ref, className: cx('ag-persona', className), style: style, role: "tablist", "aria-label": "Persona", children: personas.map((p, i) => (_jsx("button", { type: "button", role: "tab", "aria-selected": p.id === value, tabIndex: p.id === value ? 0 : -1, className: cx('ag-persona__tab', p.id === value && 'is-selected'), onClick: () => onChange(p.id), onKeyDown: (e) => key(e, i), children: p.label }, p.id))) }));
}
/**
 * The page frame: top bar, left rail and one content panel on the shell surface.
 *
 * Usage: once at the root of every Agentic screen, before any content.
 *
 * Don't: nest shells or build a second header. The content panel is the only scrolling area.
 */
export function AppShell({ topNav, personaTabs, sidebar, breadcrumb, children, className, style }) {
    return (_jsxs("div", { ...SRC, className: cx('ag-shell', className), style: style, children: [topNav, _jsxs("div", { className: "ag-shell__rail", children: [personaTabs, sidebar] }), _jsxs("main", { className: "ag-shell__panel", children: [breadcrumb, _jsx("div", { className: "ag-shell__content", children: children })] })] }));
}
