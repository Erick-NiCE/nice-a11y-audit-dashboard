import type { CSSProperties, ReactNode } from 'react';
export type PanelVariant = 'outlined' | 'raised' | 'flat';
export type PanelHeadingLevel = 2 | 3 | 4 | 5 | 6;
export interface PanelProps {
    /** Header text. Without it (and without `actions`) there is no header. */
    title?: ReactNode;
    /** One line under the title. */
    description?: ReactNode;
    /** Controls on the right of the header. Stay clickable when collapsed. */
    actions?: ReactNode;
    children?: ReactNode;
    /** Pinned bar under the body, for Save and Cancel. */
    footer?: ReactNode;
    /** Adds a disclosure toggle to the header. Needs a `title`. */
    collapsible?: boolean;
    /** Controlled expanded state. */
    open?: boolean;
    /** Initial state when uncontrolled. Default true. */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** `outlined` (default) hairline card, `raised` neumorphic, `flat` no chrome. */
    variant?: PanelVariant;
    /** Heading level of the title. Default 2. Pick the level that fits the page outline. */
    headingLevel?: PanelHeadingLevel;
    /** Remove body padding (a table or list that runs edge to edge). */
    flush?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * A titled content panel with an optional collapse.
 *
 * Header (title, description, actions), body and footer, in one bordered
 * surface. When `collapsible`, the title becomes a real button
 * (`aria-expanded`, `aria-controls`) and the body folds with a height
 * transition; the collapsed body is `inert` so nothing in it is reachable.
 * `actions` sit beside the toggle, never inside it, so they stay usable.
 *
 * Usage: group one topic of a form or settings page. Use `collapsible` for
 * secondary or advanced groups and start them closed with `defaultOpen={false}`.
 * Set `headingLevel` to fit the page's outline.
 *
 * Don't: don't nest collapsible panels more than one level, don't hide
 * required fields in a collapsed panel, and don't use it as the page
 * container; that is `PageHeader` plus layout. There is no single-open group
 * component: for a list where opening one panel closes the others, compose
 * `Panel`s with controlled `open` / `onOpenChange` state of your own.
 */
export declare function Panel(props: PanelProps): import("react").JSX.Element;
