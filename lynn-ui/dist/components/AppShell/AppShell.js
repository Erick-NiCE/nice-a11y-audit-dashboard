import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useId, useState } from 'react';
import { AppShellContext } from './shellContext.js';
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
export function AppShell(props) {
    const { topNav, personaTabs, sidebar, breadcrumb, children, defaultCollapsed = false, collapsed: collapsedProp, onCollapsedChange, drawerBreakpoint = 820, drawerLabel = 'Navigation', contained = false, className, style, } = props;
    const railId = useId();
    const mainId = `${railId}-main`;
    const [collapsedState, setCollapsedState] = useState(defaultCollapsed);
    const collapsed = collapsedProp ?? collapsedState;
    const setCollapsed = useCallback((v) => {
        if (collapsedProp === undefined)
            setCollapsedState(v);
        onCollapsedChange?.(v);
    }, [collapsedProp, onCollapsedChange]);
    const [drawer, setDrawer] = useState(false);
    const [open, setOpen] = useState(false);
    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia)
            return;
        const mq = window.matchMedia(`(max-width: ${drawerBreakpoint}px)`);
        const sync = () => {
            setDrawer(mq.matches);
            if (!mq.matches)
                setOpen(false);
        };
        sync();
        mq.addEventListener('change', sync);
        return () => mq.removeEventListener('change', sync);
    }, [drawerBreakpoint]);
    // Drawer: Escape closes, and focus returns to the opener (the menu button).
    useEffect(() => {
        if (!drawer || !open)
            return;
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setOpen(false);
                document.querySelector(`[aria-controls="${railId}"]`)?.focus();
            }
            else if (e.key === 'Tab') {
                // Keep focus inside the open drawer (it is a modal dialog).
                const nodes = Array.from(document.getElementById(railId)?.querySelectorAll('a[href], button:not([disabled])') ?? []);
                if (nodes.length === 0)
                    return;
                const first = nodes[0];
                const last = nodes[nodes.length - 1];
                const active = document.activeElement;
                const inside = nodes.includes(active);
                if (!inside) {
                    e.preventDefault();
                    first.focus();
                }
                else if (e.shiftKey && active === first) {
                    e.preventDefault();
                    last.focus();
                }
                else if (!e.shiftKey && active === last) {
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
                ?.querySelector('a, button')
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
    return (_jsx(AppShellContext.Provider, { value: ctx, children: _jsxs("div", { className: classes, style: style, children: [_jsx("a", { className: "lynn-appshell-skip", href: `#${mainId}`, children: "Skip to content" }), _jsx("header", { className: "lynn-appshell-header", children: topNav }), personaTabs ? _jsx("div", { className: "lynn-appshell-personas", children: personaTabs }) : null, _jsxs("div", { className: "lynn-appshell-body", children: [_jsx("div", { id: railId, className: "lynn-appshell-rail", role: drawer && open ? 'dialog' : undefined, "aria-modal": drawer && open ? true : undefined, "aria-label": drawer && open ? drawerLabel : undefined, children: sidebar }), drawer && open ? (_jsx("div", { className: "lynn-appshell-scrim", onClick: () => setOpen(false), "aria-hidden": "true" })) : null, _jsxs("div", { className: "lynn-appshell-panel", children: [breadcrumb, _jsx("main", { id: mainId, className: "lynn-appshell-main", tabIndex: -1, children: children })] })] })] }) }));
}
