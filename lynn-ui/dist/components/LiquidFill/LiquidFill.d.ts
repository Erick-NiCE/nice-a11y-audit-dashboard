import type { CSSProperties, ReactNode } from 'react';
export interface LiquidFillProps {
    /** Fill color. Default `#3694FC` (the `blue` accent). */
    color?: string;
    /** Opacity of the fill layer while hovered. Default 0.5. */
    opacity?: number;
    /**
     * Particle count. Default `max(110, round(width * 0.6))`, computed
     * from the container's measured width at first hover.
     */
    count?: number;
    /** Content layered above the fill. */
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/motion/liquid-fill`
 *
 * A physics-driven particle pool that splashes up, fills the container and
 * sloshes toward the cursor on hover, then drains back on leave.
 *
 * Under `prefers-reduced-motion: reduce` the fill layer stays hidden and the
 * component renders as a plain container.
 *
 * Usage: one instance, as a hover-to-discover stage - the CSS floors it at
 * 240px and paints its own `#1b1b24` ground. The simulation only starts on
 * the first hover, so an instance nobody hovers costs nothing but its markup.
 * Leave `count` unset to get the width-derived default, which keeps the pool
 * looking the same density at every size.
 *
 * Don't: don't put it anywhere a pointer will not reach - it starts on hover
 * and steers toward the cursor, so on touch it is a flat dark box forever.
 * And don't drive `color`, `opacity` or `count` from a live control: each
 * change rebuilds the simulation on the next hover. Once running it animates
 * 110+ particles through an SVG blur filter, so one per page is the budget.
 */
export declare function LiquidFill(props: LiquidFillProps): import("react").JSX.Element;
