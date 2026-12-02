import type { CSSProperties, ReactNode } from 'react';
export interface LightningProps {
    /** Filament color. Default `#B98FFF` (the `lynn` accent). Hex only. */
    color?: string;
    /** Outer glow color. Default `#6100FF` (`indigo`). Hex only. */
    glow?: string;
    /** Canvas opacity. Default 0.5. */
    opacity?: number;
    /** Number of drifting light motes. Default 54. Use 0 for none. */
    motes?: number;
    /** Let the two leading filaments bend toward the cursor. */
    followPointer?: boolean;
    /** Content layered above the canvases. */
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/motion/plasma-lightning`
 *
 * A canvas plasma ball: seven filaments radiate from a central electrode,
 * flicker via midpoint displacement, and bend toward the cursor, with
 * drifting light motes tracing the container's edge.
 *
 * Pauses whenever it scrolls off screen, and renders a single static frame
 * under `prefers-reduced-motion: reduce`. The container is framed by a rotating
 * conic-gradient ring tinted with the same `glow`/`color` pair as the
 * filaments.
 *
 * Usage: one instance per page, as a feature stage - the CSS floors it at
 * 240px tall and paints its own deep `#1b1b24` ground, so give it real width
 * and let it be the hero of its section. Anything in `children` is layered
 * above both canvases. `motes={0}` skips the second canvas entirely, which is
 * the cheap way to keep the plasma without the edge sparkle.
 *
 * Don't: don't run several at once - each instance animates two canvases
 * every frame, so a grid of them is the most expensive thing in this package.
 * And don't pass anything but a hex to `color` / `glow`: an `rgb()` string or
 * a `var(--lynn-color-blue)` is not parsed and the filaments disappear - pass
 * `designTokens.color.accent.blue` instead.
 */
export declare function Lightning(props: LightningProps): import("react").JSX.Element;
