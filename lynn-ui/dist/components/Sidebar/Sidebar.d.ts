import type { CSSProperties, ReactNode } from 'react';
export interface SidebarItem {
    /** Stable id, handed to `onSelect`. */
    id: string;
    label: string;
    /** Leading icon node (for example a Lynn `Icon...`). Shown alone when the rail is collapsed. */
    icon?: ReactNode;
    /** Marks the current page (`aria-current="page"`). */
    active?: boolean;
    /** Link target. Omit to render a button and handle `onSelect`. Ignored when the item has `children`. */
    href?: string;
    /** Trailing node, for example a count `Badge`. Hidden when collapsed. */
    badge?: ReactNode;
    /** Child items, in a collapsible subtree. */
    children?: SidebarItem[];
    /** Whether the subtree starts open. Seeded once. */
    defaultOpen?: boolean;
}
export interface SidebarSection {
    id: string;
    /** Section heading. Omit for an unlabeled top group. */
    label?: string;
    items: SidebarItem[];
}
export interface SidebarProps {
    /** The main navigation sections. */
    sections: SidebarSection[];
    /** Saved items (views, searches), under their own heading. */
    savedItems?: SidebarItem[];
    /** Heading for `savedItems`. Default "Saved". */
    savedLabel?: string;
    /** Items shared with the user, under their own heading. */
    sharedItems?: SidebarItem[];
    /** Heading for `sharedItems`. Default "Shared with me". */
    sharedLabel?: string;
    /** Called with the item id when a button item is chosen. */
    onSelect?: (id: string) => void;
    /** Collapse to icons. Defaults to the enclosing `AppShell`'s state. */
    collapsed?: boolean;
    /** Show the collapse toggle at the foot. Defaults on inside an `AppShell` on wide screens. */
    collapsible?: boolean;
    /** Accessible name of the navigation landmark. Default "Primary". */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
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
export declare function Sidebar(props: SidebarProps): import("react").JSX.Element;
