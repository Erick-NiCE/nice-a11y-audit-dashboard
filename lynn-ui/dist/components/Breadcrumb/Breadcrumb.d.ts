import type { CSSProperties } from 'react';
export interface Crumb {
    label: string;
    /** Link target. The last crumb is the current page and is never a link. */
    href?: string;
}
export interface BreadcrumbProps {
    /** The trail, root first. The last crumb is the current page. */
    items: Crumb[];
    /**
     * Collapse the middle of a long trail behind an expander once it has more
     * than this many items. Default 4. The first and last two always stay.
     */
    maxItems?: number;
    /** Accessible name of the landmark. Default "Breadcrumb". */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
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
export declare function Breadcrumb(props: BreadcrumbProps): import("react").JSX.Element;
