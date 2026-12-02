import type { CSSProperties, ReactNode } from 'react';
export interface FloatProps {
    /** The icon, badge or small element to bob. */
    children: ReactNode;
    /** Peak vertical travel in px. Default 6. */
    distance?: number;
    /** Loop duration in seconds. Default 6. */
    duration?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/motion/float`
 *
 * A gentle 6px vertical bob for icons and badges.
 *
 * Usage: for one small decorative thing - a hero glyph, a `Badge`, an icon
 * tile. `distance` is normalized with `-Math.abs()`, so the sign you pass does
 * not matter, and the default is 6px over 6s. Self-disables
 * under `prefers-reduced-motion: reduce`.
 *
 * Don't: don't wrap anything the reader has to click or read precisely - a
 * permanently drifting target is harder to hit and harder to scan, and the
 * loop never settles. And note it renders a `div`, so wrapping an inline
 * element forces a block box into the line.
 */
export declare function Float(props: FloatProps): import("react").JSX.Element;
