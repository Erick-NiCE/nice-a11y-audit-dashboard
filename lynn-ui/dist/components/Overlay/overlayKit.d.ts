import type { CSSProperties, ReactNode, RefObject } from 'react';
export declare function prefersReducedMotion(): boolean;
export declare function getFocusable(root: HTMLElement): HTMLElement[];
export declare function cx(...parts: Array<string | false | null | undefined>): string;
export declare function nextId(prefix: string): string;
export declare function lockScroll(): () => void;
export type DismissReason = 'escape' | 'outside' | 'tab';
export interface LayerOptions {
    /** `modal` traps focus and makes the page inert; `anchored` does not. */
    kind: 'modal' | 'anchored';
    /** Escape dismisses this layer when it is the top one. */
    escape: boolean;
    /** A pointer press outside this layer (and layers above it) dismisses it. */
    outside: boolean;
    /** The element that opened an anchored layer; presses on it are "inside". */
    trigger?: () => HTMLElement | null;
    /** Where Tab hands focus back to when it differs from `trigger` (submenus). */
    tabReturn?: () => HTMLElement | null;
    dismiss: (reason: DismissReason) => void;
    /** A press landed inside this layer's host but no layer above consumed it. */
    onSelfPointerDown?: (target: Node) => boolean | void;
}
export interface OverlayPortalProps {
    children: ReactNode;
    layer: LayerOptions;
    /** Lock page scroll while mounted (modals and drawers). */
    lockPageScroll?: boolean;
    /**
     * False while the content is only mounted to play its exit transition: the
     * layer leaves the stack (page no longer inert, scroll unlocked) at once so
     * focus can return to the opener, which cannot take focus while inert.
     */
    active?: boolean;
    /** Receives the host element (the node that wraps the portaled content). */
    hostRef?: RefObject<HTMLDivElement | null>;
}
/**
 * Portals `children` to a fresh `<div class="lynn-overlay-root">` on <body>,
 * stamps it with the active Lynn theme, and registers it in the layer stack.
 */
export declare function OverlayPortal(props: OverlayPortalProps): import("react").JSX.Element;
/**
 * Keeps content mounted for `exitMs` after `open` goes false so an exit
 * transition can play. `shown` flips on two frames after mount (so the enter
 * transition has a starting state) and off the instant `open` goes false.
 * Under reduced motion there is no delay either way.
 */
export declare function usePresence(open: boolean, exitMs?: number): {
    mounted: boolean;
    shown: boolean;
};
export interface FocusScopeOptions {
    /** Element (or selector inside the container) that gets focus first. */
    initialFocus?: RefObject<HTMLElement | null> | (() => HTMLElement | null);
    /** Where focus goes on close when the opener is gone. */
    returnFocus?: RefObject<HTMLElement | null>;
    /** Skip moving focus in (used by hover popovers). */
    skipInitialFocus?: boolean;
    /**
     * False until the surface can take focus (a floating box is
     * `visibility: hidden` until it has been positioned). Default true.
     */
    ready?: boolean;
}
/**
 * Mount inside the portaled surface. Moves focus in on mount, and returns it
 * to whatever was focused before when `open` goes false or the surface
 * unmounts.
 */
export declare function useFocusScope(open: boolean, containerRef: RefObject<HTMLElement | null>, options?: FocusScopeOptions): void;
export type Side = 'top' | 'bottom' | 'left' | 'right';
export type Align = 'start' | 'center' | 'end';
export type Placement = Side | `${Side}-start` | `${Side}-end`;
export interface Position {
    x: number;
    y: number;
    side: Side;
    /** Anchor center along the cross axis, relative to the floating box. */
    arrow: number;
    maxHeight: number;
}
export declare function computePosition(anchor: DOMRect, size: {
    width: number;
    height: number;
}, placement: Placement, offset: number, pad?: number): Position;
export interface FloatingOptions {
    open: boolean;
    anchor: () => HTMLElement | null;
    floatingRef: RefObject<HTMLElement | null>;
    placement: Placement;
    offset?: number;
    /** Make the floating box at least as wide as the anchor. */
    matchWidth?: boolean;
}
/**
 * Positions a `position: fixed` floating box against an anchor: flips to the
 * opposite side when there is no room, shifts along the cross axis to stay in
 * the viewport, caps its height to the room that is left, and tracks scroll,
 * resize and the box's own size changes.
 */
export declare function useFloating(options: FloatingOptions): {
    position: Position | null;
    style: CSSProperties;
    update: () => void;
};
export declare function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void): [T, (next: T) => void];
/**
 * Sets `aria-haspopup`, `aria-expanded` and `aria-controls` on the real
 * control inside a trigger wrapper (the wrapper itself is not interactive).
 */
export declare function useTriggerAria(wrapRef: RefObject<HTMLElement | null>, state: {
    open: boolean;
    popup: 'dialog' | 'menu';
    controls?: string;
}): void;
export interface OverlayIconProps {
    size?: number;
    className?: string;
}
export declare const IconX: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconChevronRight: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconChevronLeft: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconArrowLeft: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconInfoCircle: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconAlertCircle: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconAlertTriangle: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconCircleCheck: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconExternalLink: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconSearch: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconInbox: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconDots: (p: OverlayIconProps) => import("react").JSX.Element;
export declare const IconCheckSmall: (p: OverlayIconProps) => import("react").JSX.Element;
