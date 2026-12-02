import type { CSSProperties, ReactNode, RefObject } from 'react';
export type SidePanelSide = 'left' | 'right';
export type SidePanelSize = 'sm' | 'md' | 'lg';
export type SidePanelMode = 'overlay' | 'inline';
export type SidePanelCloseReason = 'close' | 'escape' | 'outside';
export interface SidePanelProps {
    /** Whether the panel is shown. Controlled. */
    open: boolean;
    /** Called by the X, and (overlay mode) by Escape and a scrim press. */
    onClose: (reason: SidePanelCloseReason) => void;
    /** Panel heading. Also the accessible name. */
    title: ReactNode;
    /** One line under the title. */
    description?: ReactNode;
    children?: ReactNode;
    /** Pinned bottom bar, usually the Save and Cancel buttons. */
    footer?: ReactNode;
    /** Which edge it slides from. Default `right`. */
    side?: SidePanelSide;
    /** `sm` 320px, `md` 420px (default), `lg` 600px. */
    size?: SidePanelSize;
    /**
     * `overlay` (default) is a modal drawer: scrim, focus trap, page inert,
     * scroll locked, Escape and scrim close it. `inline` is a non-modal
     * `complementary` region that takes its width from the layout, so the page
     * stays usable beside it; only the X closes it.
     */
    mode?: SidePanelMode;
    /** Escape closes (overlay mode). Default true. */
    closeOnEscape?: boolean;
    /** A scrim press closes (overlay mode). Default true. */
    closeOnOutsideClick?: boolean;
    /** Adds a drag and arrow-key handle on the inner edge. Default false. */
    resizable?: boolean;
    /** Initial width in px when `resizable`. Overrides `size`. */
    defaultWidth?: number;
    minWidth?: number;
    maxWidth?: number;
    showClose?: boolean;
    closeLabel?: string;
    initialFocusRef?: RefObject<HTMLElement | null>;
    returnFocusRef?: RefObject<HTMLElement | null>;
    className?: string;
    style?: CSSProperties;
}
/**
 * A side panel (drawer).
 *
 * In `overlay` mode it behaves like a dialog that slides in from an edge:
 * portaled, themed, focus trapped and returned, Escape and scrim close it,
 * the page behind is `inert` and scroll is locked. In `inline` mode it stays
 * in the layout flow as a `complementary` region beside your content. It
 * slides in and out, and is instant under `prefers-reduced-motion`.
 *
 * `resizable` adds a separator on the inner edge: drag it, or focus it and
 * use Arrow keys (Shift for a bigger step), Home and End.
 *
 * Usage: use it for detail, edit and filter work that should keep the page
 * behind it in view (`inline`) or that is short-lived (`overlay`). Put the
 * Save and Cancel pair in `footer` so it stays visible while the body
 * scrolls. Keep `open` in your own state and flip it in `onClose`.
 *
 * Don't: don't use `overlay` mode for something people must keep editing
 * while they read the page (use `inline`), and don't stack a modal on top of
 * a panel for a routine confirmation; put the confirmation in the footer.
 * Don't use it for a one-question decision; that is `Modal`.
 */
export declare function SidePanel(props: SidePanelProps): import("react").JSX.Element | null;
