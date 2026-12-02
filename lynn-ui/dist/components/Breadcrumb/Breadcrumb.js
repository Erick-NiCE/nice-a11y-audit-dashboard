import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ShellIcon } from '../AppShell/shellIcons.js';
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
export function Breadcrumb(props) {
    const { items, maxItems = 4, ariaLabel = 'Breadcrumb', className, style } = props;
    const [expanded, setExpanded] = useState(false);
    const collapse = !expanded && items.length > maxItems;
    const shown = collapse
        ? [items[0], 'more', ...items.slice(-2)]
        : items;
    const classes = ['lynn-breadcrumb', className].filter(Boolean).join(' ');
    return (_jsx("nav", { className: classes, style: style, "aria-label": ariaLabel, children: _jsx("ol", { className: "lynn-breadcrumb-list", children: shown.map((c, i) => {
                const last = i === shown.length - 1;
                return (_jsxs("li", { className: "lynn-breadcrumb-li", children: [c === 'more' ? (_jsx("button", { type: "button", className: "lynn-breadcrumb-more", "aria-label": `Show ${items.length - 3} hidden levels`, onClick: () => setExpanded(true), children: _jsx(ShellIcon.Dots, {}) })) : last ? (_jsx("span", { className: "lynn-breadcrumb-item lynn-breadcrumb-current", "aria-current": "page", children: c.label })) : c.href ? (_jsx("a", { className: "lynn-breadcrumb-item", href: c.href, children: c.label })) : (_jsx("span", { className: "lynn-breadcrumb-item", children: c.label })), !last ? _jsx(ShellIcon.ChevronRight, { className: "lynn-breadcrumb-sep", size: 12 }) : null] }, c === 'more' ? 'more' : c.label + i));
            }) }) }));
}
