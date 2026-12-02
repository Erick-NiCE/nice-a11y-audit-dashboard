import type { CSSProperties, ReactNode } from 'react';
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
export declare function AppShell(props: AppShellProps): import("react").JSX.Element;
