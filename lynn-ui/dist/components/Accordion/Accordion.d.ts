import type { CSSProperties, ReactNode } from 'react';
export interface AccordionProps {
    /** The `AccordionItem`s. */
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * A stack of independently collapsible sections.
 *
 * Deliberately NOT exclusive: opening one item does not close the others.
 * A reference panel is compared across sections, and an FAQ reader opens two
 * questions at once.
 *
 * Usage: a layout wrapper and nothing more - it holds no state and passes no
 * context, so each `AccordionItem` owns its own open flag. Use it to get the
 * stacked spacing; a lone collapsible section works fine as a bare
 * `AccordionItem`.
 *
 * Don't: don't reach for this when you need exclusive "one open at a time"
 * behavior - there is no mechanism here to close a sibling, and no prop will
 * give you one.
 */
export declare function Accordion(props: AccordionProps): import("react").JSX.Element;
export interface AccordionItemProps {
    /**
     * Stable id. Also the `localStorage` suffix when `persist` is on, so
     * renaming one resets its collapsed state for existing users.
     */
    id: string;
    title: ReactNode;
    /**
     * The header's hover tooltip, and where a section explains itself. The
     * explanation is deliberately not rendered inline: a paragraph under every
     * heading is read once and then costs vertical space forever.
     */
    hint?: string;
    /**
     * Controls rendered to the right of the title and *outside* the toggle,
     * because a button cannot be nested inside a button. Pass real primitives
     * (`Button`, `Tabs`, `Switch`) here.
     */
    actions?: ReactNode;
    /**
     * Open state on first render, before any stored value. Defaults to `true`:
     * a first-time reader should see what is in here, not a stack of closed
     * headers.
     */
    defaultOpen?: boolean;
    /**
     * Remember the open state across reloads. Defaults on. Turn it off for a list of independent,
     * equal-weight items (a plain FAQ), where a remembered open question is
     * noise rather than a preference.
     */
    persist?: boolean;
    /** Section contents. */
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * One collapsible section.
 *
 * A card with a chevron that rotates 90 degrees when open, a `hint` tooltip
 * on the header, an `actions` slot outside the toggle, and a
 * `localStorage`-remembered open state whose storage key is derived from
 * `id`.
 *
 * Usage: `id` is both the `aria-controls` target and the `localStorage` suffix,
 * so pick something stable and meaningful. Explain a section through `hint`
 * (a header tooltip) rather than a paragraph that costs vertical space
 * forever, and put any control - a `Button`, a `Badge`, a `Switch` - in
 * `actions`, which renders outside the toggle because a button cannot nest
 * inside a button. Set `persist={false}` for equal-weight lists such as a
 * plain FAQ, where a remembered open row is noise rather than a preference.
 *
 * Don't: don't rename a shipped section's `id` - the stored key moves with it,
 * so every existing reader silently loses their collapsed state. And don't
 * expect `defaultOpen` to keep applying once `persist` is on: it seeds the
 * first render only, and any stored value takes precedence from then on.
 */
export declare function AccordionItem(props: AccordionItemProps): import("react").JSX.Element;
