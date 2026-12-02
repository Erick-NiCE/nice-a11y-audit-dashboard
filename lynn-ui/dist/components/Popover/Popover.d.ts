import type { CSSProperties, ReactNode } from 'react';
import type { Placement } from '../Overlay/overlayKit.js';
export type PopoverTrigger = 'click' | 'hover';
export type { Placement as PopoverPlacement } from '../Overlay/overlayKit.js';
export interface PopoverProps {
    /** The control that opens it. A real `Button` or DOM element. */
    children: ReactNode;
    /** The popover body. May contain interactive content in `click` mode. */
    content: ReactNode;
    /** Optional heading. Becomes the accessible name. */
    title?: ReactNode;
    /** Accessible name when there is no `title`. */
    ariaLabel?: string;
    /** Controlled open state. */
    open?: boolean;
    /** Initial open state when uncontrolled. */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /**
     * `click` (default) toggles on press, moves focus in, and is a non-modal
     * dialog. `hover` opens on hover and keyboard focus after a short delay and
     * stays open while the pointer is over it (WCAG 1.4.13); Escape dismisses.
     * Hover content must not be the only way to reach something on touch.
     */
    trigger?: PopoverTrigger;
    /**
     * Preferred side and alignment, `bottom` (default), `top-start`,
     * `right-end`, and so on. It flips when there is no room and shifts to
     * stay in the viewport.
     */
    placement?: Placement;
    /** Show the pointer arrow. Default true. */
    arrow?: boolean;
    /** Gap between trigger and popover in px. Default 10. */
    offset?: number;
    /** Max width in px. Default 320. */
    maxWidth?: number;
    /** Show an X when there is a title (click mode). Default true. */
    showClose?: boolean;
    closeLabel?: string;
    /** Delay before a hover popover opens, in ms. Default 150. */
    hoverDelay?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * A popover: a small floating panel attached to a trigger.
 *
 * Portaled to <body> with the active theme, positioned against the trigger
 * with its own collision handling (flip, shift, height cap) and re-positioned
 * on scroll and resize. In `click` mode focus moves into it and returns to
 * the trigger on close; Escape, a press outside and Tab all close it. The
 * trigger gets `aria-haspopup`, `aria-expanded` and `aria-controls`.
 *
 * Usage: use it for a few lines of help, a small form or a picker that
 * belongs to one control. Pass a real `Button` as the child. Give it a
 * `title` when the content is more than a sentence. Use `trigger="hover"`
 * only for supplementary, non-essential detail.
 *
 * Don't: don't put a long form or anything people need to keep open while
 * they work elsewhere in it (use `SidePanel` or `Modal`); don't use it for a
 * plain label, that is `Tooltip`; don't open it from hover alone when the
 * content is required, touch and keyboard users need `click`.
 */
export declare function Popover(props: PopoverProps): import("react").JSX.Element;
