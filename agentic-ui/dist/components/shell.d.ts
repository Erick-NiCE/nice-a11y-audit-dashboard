import { type ReactElement, type ReactNode } from 'react';
import { BaseProps, type IconName } from './internal';
/** One entry in the {@link Sidebar}. */
export interface SidebarItem {
    /** Stable id. */
    id: string;
    /** Visible label. */
    label: string;
    /** Optional leading glyph. */
    icon?: IconName;
    /** Marks the current page (`aria-current="page"`). */
    active?: boolean;
    /** Link target. Omit to render a button and handle `onSelect`. */
    href?: string;
    /** Child items, shown in a collapsible subtree. */
    children?: SidebarItem[];
    /** Whether the subtree starts open. Seeded once. */
    defaultOpen?: boolean;
}
/** A labeled group of {@link SidebarItem}s. */
export interface SidebarSection {
    /** Stable id. */
    id: string;
    /** Section heading. Omit for an unlabeled top group. */
    label?: string;
    /** Items in the section. */
    items: SidebarItem[];
}
/** Props for {@link Sidebar}. */
export interface SidebarProps extends BaseProps {
    /** The main navigation sections. */
    sections: SidebarSection[];
    /** Saved artifacts, listed under their own heading. */
    savedArtifacts?: SidebarItem[];
    /** Items shared with the current user, listed under their own heading. */
    sharedWithMe?: SidebarItem[];
    /** Called with the item id when a button item is chosen. */
    onSelect?: (id: string) => void;
    /** Accessible name of the navigation landmark. Defaults to "Primary". */
    ariaLabel?: string;
}
/**
 * The left navigation: sections, collapsible subtrees, saved artifacts and shared-with-me.
 *
 * Usage: pass sections that match the active persona; the caller marks `active`.
 *
 * Don't: nest deeper than two levels or put actions (create, delete) in it.
 */
export declare function Sidebar({ sections, savedArtifacts, sharedWithMe, onSelect, ariaLabel, className, style }: SidebarProps): ReactElement;
/** Props for {@link TopNav}. */
export interface TopNavProps extends BaseProps {
    /** Product name shown next to the mark, for example "Agentic Workspace". */
    productName: string;
    /** Custom logo node; defaults to a neutral mark. */
    logo?: ReactNode;
    /** Label of the release switcher, for example "December 2026". Omit to hide it. */
    release?: string;
    /** Called when the release switcher is activated. */
    onReleaseClick?: () => void;
    /** Called when the app switcher (grid) is activated. */
    onAppsClick?: () => void;
    /** Called when help is activated. */
    onHelpClick?: () => void;
    /** Unread notification count; the badge hides at 0. */
    notificationCount?: number;
    /** Called when the bell is activated. */
    onNotificationsClick?: () => void;
    /** Two-letter initials for the avatar. */
    initials?: string;
    /** Full name of the signed-in user, used as the avatar's accessible name. */
    userName?: string;
    /** Called when the avatar menu is activated. */
    onUserClick?: () => void;
}
/**
 * The top bar: product mark, app switcher, release switcher, help, notifications and avatar.
 *
 * Usage: first element of `AppShell`; exactly one per page.
 *
 * Don't: add more icon buttons than these, or put page-level actions here.
 */
export declare function TopNav({ productName, logo, release, onReleaseClick, onAppsClick, onHelpClick, notificationCount, onNotificationsClick, initials, userName, onUserClick, className, style }: TopNavProps): ReactElement;
/** One crumb in a {@link BreadcrumbBar}. */
export interface Crumb {
    /** Visible label. */
    label: string;
    /** Link target. The last crumb is the current page and ignores it. */
    href?: string;
}
/** Props for {@link BreadcrumbBar}. */
export interface BreadcrumbBarProps extends BaseProps {
    /** The trail, root first. The last crumb is the current page. */
    items: Crumb[];
    /** Called when the Ask button is activated. Omit to hide it. */
    onAsk?: () => void;
    /** Label of the Ask button. Defaults to "Ask". */
    askLabel?: string;
}
/**
 * The breadcrumb trail with the page-level Ask button on the right.
 *
 * Usage: directly under `TopNav`; Ask opens the conversation scoped to the current page.
 *
 * Don't: use it as a page title or put other actions beside Ask.
 */
export declare function BreadcrumbBar({ items, onAsk, askLabel, className, style }: BreadcrumbBarProps): ReactElement;
/** One persona in {@link PersonaTabs}. */
export interface Persona {
    /** Stable id. */
    id: string;
    /** Visible label, for example "WFM". */
    label: string;
}
/** Props for {@link PersonaTabs}. */
export interface PersonaTabsProps extends BaseProps {
    /** The personas, for example All use cases, Admin, QA, WFM, Analyst. */
    personas: Persona[];
    /** Id of the active persona. The caller owns state and swaps the `Sidebar` sections. */
    value: string;
    /** Called with the persona id when one is chosen. */
    onChange: (id: string) => void;
}
/**
 * Persona tabs: choosing a persona changes the navigation the sidebar shows.
 *
 * Usage: in the shell above the sidebar; keep it to five or fewer.
 *
 * Don't: use it for page-level tabs (use `PageTabs`).
 */
export declare function PersonaTabs({ personas, value, onChange, className, style }: PersonaTabsProps): ReactElement;
/** Props for {@link AppShell}. */
export interface AppShellProps extends BaseProps {
    /** A `TopNav`. */
    topNav: ReactNode;
    /** A `PersonaTabs` placed at the top of the left rail. Optional. */
    personaTabs?: ReactNode;
    /** A `Sidebar`. */
    sidebar: ReactNode;
    /** A `BreadcrumbBar`, shown above the page content. */
    breadcrumb?: ReactNode;
    /** The page content, rendered inside the single white panel. */
    children: ReactNode;
}
/**
 * The page frame: top bar, left rail and one content panel on the shell surface.
 *
 * Usage: once at the root of every Agentic screen, before any content.
 *
 * Don't: nest shells or build a second header. The content panel is the only scrolling area.
 */
export declare function AppShell({ topNav, personaTabs, sidebar, breadcrumb, children, className, style }: AppShellProps): ReactElement;
