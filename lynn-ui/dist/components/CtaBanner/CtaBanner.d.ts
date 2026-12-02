import type { CSSProperties, ReactNode } from 'react';
import type { ButtonVariant } from '../Button/Button.js';
/**
 * `gradient` - an indigo-to-blue gradient panel with an indigo border and a
 * solid blue pill CTA.
 * `tinted` - a flat `lynn`-tinted panel at a tighter scale with a
 * translucent CTA.
 */
export type CtaBannerVariant = 'gradient' | 'tinted';
export interface CtaBannerProps {
    /** The pitch. Pass markup to keep a bold leading clause. */
    text: ReactNode;
    ctaLabel: ReactNode;
    ctaHref: string;
    variant?: CtaBannerVariant;
    /**
     * Overrides the CTA's `Button` variant. Defaults to `primary` for
     * `gradient` and `secondary` for `tinted`.
     */
    ctaVariant?: ButtonVariant;
    /** Leading glyph on the CTA. */
    ctaIcon?: ReactNode;
    /** Anchor target, e.g. `_blank` for an external link. */
    ctaTarget?: string;
    /** Anchor rel. Defaults to `noopener` whenever `ctaTarget` is set. */
    ctaRel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A promo panel: a sentence on the left, one pill CTA on
 * the right, stacking under 720px.
 *
 * The two variants differ only in fill, scale and CTA weight.
 *
 * Usage: one per section, at the end of it - `gradient` for the loud
 * strip and `tinted` for the quieter in-page one. `variant` also
 * picks the CTA's default weight (`primary` for gradient, `secondary` for
 * tinted), so only reach for `ctaVariant` when you want to break that
 * pairing. `text` takes markup, so it can carry a bold
 * leading clause.
 *
 * Don't: don't set `ctaTarget="_blank"` and also pass a `ctaRel` that omits
 * `noopener` - the safe default is only applied when `ctaRel` is left unset,
 * so specifying `ctaRel` opts you out of it. And don't pass a second action:
 * there is one CTA slot by design, and a banner with two competing buttons is
 * the pattern this component exists to prevent.
 */
export declare function CtaBanner(props: CtaBannerProps): import("react").JSX.Element;
