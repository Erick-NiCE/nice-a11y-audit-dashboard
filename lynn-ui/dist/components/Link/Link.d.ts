import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';
export type LinkVariant = 'inline' | 'standalone' | 'subtle';
export interface LinkProps {
    children: ReactNode;
    /** Destination. Without it (and with `onClick`) a real `<button>` renders. */
    href?: string;
    /**
     * `inline` (default) is underlined body-text link. `standalone` is a
     * stronger, un-underlined link for a link on its own line, underlined on
     * hover. `subtle` keeps the surrounding text colour and underlines.
     */
    variant?: LinkVariant;
    /**
     * Opens in a new tab. Adds `rel="noopener noreferrer"`, an external-link
     * icon, and a screen-reader note. Also inferred from an absolute `http`
     * URL on another origin unless you pass `false`.
     */
    external?: boolean;
    /** Leading icon node. */
    icon?: ReactNode;
    /** Inert and announced as disabled. No navigation, not in the tab order. */
    disabled?: boolean;
    target?: string;
    rel?: string;
    onClick?: MouseEventHandler<HTMLElement>;
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A text link.
 *
 * A real `<a>` when it has an `href`, a real `<button>` when it only has an
 * `onClick` (an action that looks like a link), so semantics are never faked
 * with `role`. The focus ring is always visible. A disabled link drops its
 * `href` and sets `aria-disabled`. The underline is the non-colour cue, in
 * every variant.
 *
 * Usage: use `inline` inside a sentence, `standalone` for a "Read the docs"
 * line on its own, `subtle` where the link colour would fight the content.
 * Write link text that makes sense out of context ("Release notes", not
 * "click here"). External destinations get `target`, `rel`, the icon and the
 * screen-reader note for free.
 *
 * Don't: don't use `Link` for a primary action (that is `Button`), don't
 * wrap it around block content, and don't use `onClick` with a `href` to
 * fake navigation; routers should render their own anchor with `className`.
 */
export declare const Link: import("react").ForwardRefExoticComponent<LinkProps & import("react").RefAttributes<HTMLElement>>;
