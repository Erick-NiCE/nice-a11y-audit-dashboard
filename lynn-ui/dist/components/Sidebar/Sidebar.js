import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { ShellIcon } from '../AppShell/shellIcons.js';
import { useAppShell } from '../AppShell/shellContext.js';
import { Tooltip } from '../Tooltip/Tooltip.js';
function Item({ item, depth, collapsed, onActivate, expandRail }) {
    const [open, setOpen] = useState(!!item.defaultOpen || hasActive(item));
    const subId = useId();
    const kids = item.children;
    const classes = [
        'lynn-sidebar-item',
        item.active ? 'lynn-sidebar-item-active' : null,
        depth > 0 ? 'lynn-sidebar-item-child' : null,
    ]
        .filter(Boolean)
        .join(' ');
    const body = (_jsxs(_Fragment, { children: [_jsx("span", { className: "lynn-sidebar-icon", children: item.icon ?? _jsx(ShellIcon.Dot, { size: 14 }) }), _jsx("span", { className: "lynn-sidebar-label", children: item.label }), item.badge ? _jsx("span", { className: "lynn-sidebar-badge", children: item.badge }) : null, kids?.length ? (_jsx("span", { className: "lynn-sidebar-caret", "data-open": open || undefined, children: _jsx(ShellIcon.ChevronRight, { size: 14 }) })) : null] }));
    let control;
    if (kids?.length) {
        control = (_jsx("button", { type: "button", className: classes, "aria-expanded": open, "aria-controls": subId, "aria-label": collapsed ? item.label : undefined, onClick: () => {
                if (collapsed) {
                    expandRail();
                    setOpen(true);
                }
                else
                    setOpen(!open);
            }, children: body }));
    }
    else if (item.href) {
        control = (_jsx("a", { className: classes, href: item.href, "aria-current": item.active ? 'page' : undefined, "aria-label": collapsed ? item.label : undefined, onClick: () => onActivate(item), children: body }));
    }
    else {
        control = (_jsx("button", { type: "button", className: classes, "aria-current": item.active ? 'page' : undefined, "aria-label": collapsed ? item.label : undefined, onClick: () => onActivate(item), children: body }));
    }
    return (_jsxs("li", { className: "lynn-sidebar-li", children: [collapsed && depth === 0 ? _jsx(Tooltip, { label: item.label, side: "right", children: control }) : control, kids?.length && open && !collapsed ? (_jsx("ul", { id: subId, className: "lynn-sidebar-sub", children: kids.map((k) => (_jsx(Item, { item: k, depth: depth + 1, collapsed: collapsed, onActivate: onActivate, expandRail: expandRail }, k.id))) })) : null] }));
}
function hasActive(item) {
    return !!item.children?.some((c) => c.active || hasActive(c));
}
/**
 * The left navigation rail: labeled sections, collapsible subtrees, saved and
 * shared items, and a collapse-to-icons toggle.
 *
 * Lynn-designed from the Agentic `Sidebar` and Lyra's app-shell pattern, not
 * yet validated against product designs. It is a real `nav` landmark of links
 * and buttons (Tab moves through every item, Enter or Space activates, a
 * subtree toggle announces `aria-expanded`), the current page carries
 * `aria-current="page"` and a left bar as well as a tint, and when collapsed
 * each icon keeps its text as an accessible name and a tooltip. Inside an
 * `AppShell` at phone width it lives in the drawer and closes on selection.
 *
 * Usage: place it as `AppShell`'s `sidebar`. Give every item an `icon` so the
 * collapsed rail stays legible, give link items an `href` and button items an
 * `onSelect` handler, and keep subtrees to one level.
 *
 * Don't: don't nest subtrees deeper than two levels, and don't rely on `badge`
 * for anything essential: it is hidden when the rail is collapsed. Items with
 * `children` are toggles only; their `href` is ignored.
 */
export function Sidebar(props) {
    const { sections, savedItems, savedLabel = 'Saved', sharedItems, sharedLabel = 'Shared with me', onSelect, collapsed: collapsedProp, collapsible, ariaLabel = 'Primary', className, style, } = props;
    const shell = useAppShell();
    const collapsed = collapsedProp ?? shell?.collapsed ?? false;
    const canToggle = collapsible ?? (shell != null && !shell.drawer);
    const onActivate = (item) => {
        onSelect?.(item.id);
        if (shell?.drawer)
            shell.setOpen(false);
    };
    const expandRail = () => shell?.setCollapsed(false);
    const all = [...sections];
    if (savedItems?.length)
        all.push({
            id: '__saved',
            label: savedLabel,
            items: savedItems.map((s) => ({ ...s, icon: s.icon ?? _jsx(ShellIcon.Bookmark, {}) })),
        });
    if (sharedItems?.length)
        all.push({ id: '__shared', label: sharedLabel, items: sharedItems });
    const classes = ['lynn-sidebar', collapsed ? 'lynn-sidebar-collapsed' : null, className]
        .filter(Boolean)
        .join(' ');
    return (_jsxs("nav", { className: classes, style: style, "aria-label": ariaLabel, children: [_jsx("div", { className: "lynn-sidebar-scroll", children: all.map((section) => (_jsxs("section", { className: "lynn-sidebar-section", "aria-label": section.label, children: [section.label ? (_jsx("h2", { className: "lynn-sidebar-heading", children: section.label })) : null, _jsx("ul", { className: "lynn-sidebar-list", children: section.items.map((item) => (_jsx(Item, { item: item, depth: 0, collapsed: collapsed, onActivate: onActivate, expandRail: expandRail }, item.id))) })] }, section.id))) }), canToggle ? (_jsxs("button", { type: "button", className: "lynn-sidebar-toggle", "aria-pressed": collapsed, "aria-label": collapsed ? 'Expand sidebar' : 'Collapse sidebar', onClick: () => shell?.setCollapsed(!collapsed), children: [collapsed ? _jsx(ShellIcon.ChevronsRight, {}) : _jsx(ShellIcon.ChevronsLeft, {}), _jsx("span", { className: "lynn-sidebar-label", children: "Collapse" })] })) : null] }));
}
