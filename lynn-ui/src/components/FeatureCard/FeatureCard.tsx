import type { CSSProperties, ReactNode } from 'react';
import { Badge } from '../Badge/Badge.js';
import type { BadgeStatus } from '../Badge/Badge.js';

/** `full` is the large tile card; `compact` is the tighter grid scale. */
export type FeatureCardDensity = 'full' | 'compact';

export interface FeatureCardProps {
  /** Glyph or icon node for the tile. */
  icon: ReactNode;
  /**
   * Any CSS gradient. Fills the icon tile and the top glow stripe, e.g.
   * `linear-gradient(135deg,#3694FC,#025AFB)`.
   */
  iconGradient: string;
  name: ReactNode;
  tagline?: ReactNode;
  /**
   * The accent-quote body block. Pass markup for a leading
   * bold clause: `<><strong>Why use it:</strong> ...</>`.
   */
  whyText?: ReactNode;
  /** Small uppercase heading above the bullet list. */
  bulletsLabel?: string;
  /** The "what it handles" list, each bullet dotted in `accentColor`. */
  bullets?: ReactNode[];
  /** Neutral outlined pills in the footer, e.g. `['Figma', 'Chrome']`. */
  tags?: string[];
  /** Footer status pill label, e.g. `Live`. */
  status?: ReactNode;
  /** Which status pair the footer badge renders. */
  statusVariant?: BadgeStatus;
  /**
   * Any CSS color. Tints the bullet dots, the quote rule, the bullets label
   * and the hover ring.
   */
  accentColor?: string;
  /**
   * `full` - 52px gradient tile, 22px name, 28px padding, 3px glow stripe.
   * `compact` - bare 22px glyph, 15px name, 20px padding, 2px stripe.
   */
  density?: FeatureCardDensity;
  /** Anchor id, so a DocRail section link can jump to this card. */
  id?: string;
  /** Extra body content, rendered after the bullet list. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

interface FeatureCardCSSProperties extends CSSProperties {
  '--lynn-t-color'?: string;
  '--lynn-t-gradient'?: string;
}

/**
 * The rich icon-tile feature card.
 *
 * Icon tile, name, an accent-quote block, a bullet list, tags and a status
 * pill.
 *
 * `density="compact"` is the same card at a tighter scale with the icon tile
 * dropped, for dense grids.
 *
 * Usage: `iconGradient` and `accentColor` are raw CSS values forwarded as
 * `--lynn-t-gradient` / `--lynn-t-color`, so build them out of
 * `designTokens.color.accent[...]` rather than a fresh hex, and keep the two
 * in the same accent family - the gradient fills the tile and the flat color
 * tints the bullet dots, the quote rule and the hover ring. `whyText` takes
 * markup so a bold lead-in such as "Why use it:" survives. Give the card an
 * `id` when a `DocRail` section link should jump to it.
 *
 * Don't: don't pass `statusVariant` without `status` - the footer badge only
 * renders when there is a `status` label, so the variant alone is a silent
 * no-op. And don't use `density="compact"` with a rich `icon` node: that
 * density drops the 52px gradient tile down to a bare 22px glyph, so anything
 * detailed becomes unreadable.
 */
export function FeatureCard(props: FeatureCardProps) {
  const {
    icon,
    iconGradient,
    name,
    tagline,
    whyText,
    bulletsLabel = 'What it handles',
    bullets = [],
    tags = [],
    status,
    statusVariant = 'active',
    accentColor = 'var(--lynn-color-blue)',
    density = 'full',
    id,
    children,
    className,
    style,
  } = props;

  const classes = [
    'lynn-feature-card',
    `lynn-feature-card-${density}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const mergedStyle: FeatureCardCSSProperties = {
    ...style,
    '--lynn-t-color': accentColor,
    '--lynn-t-gradient': iconGradient,
  };

  const hasFooter = tags.length > 0 || status != null;

  return (
    <div className={classes} style={mergedStyle} id={id}>
      <div className="lynn-feature-card-glow" aria-hidden="true" />

      <div className="lynn-feature-card-header">
        <div className="lynn-feature-card-icon" aria-hidden="true">
          {icon}
        </div>
        <div className="lynn-feature-card-name-wrap">
          <div className="lynn-feature-card-name">{name}</div>
          {tagline != null ? (
            <div className="lynn-feature-card-tagline">{tagline}</div>
          ) : null}
        </div>
      </div>

      <div className="lynn-feature-card-body">
        {whyText != null ? (
          <p className="lynn-feature-card-why">{whyText}</p>
        ) : null}

        {bullets.length > 0 ? (
          <>
            <div className="lynn-feature-card-bullets-label">{bulletsLabel}</div>
            <ul className="lynn-feature-card-bullets">
              {bullets.map((bullet, index) => (
                // Bullets are prose, with no id of their own to key on.
                <li key={index}>{bullet}</li>
              ))}
            </ul>
          </>
        ) : null}

        {children}

        {hasFooter ? (
          <div className="lynn-feature-card-footer">
            <div className="lynn-feature-card-tags">
              {tags.map((tag) => (
                <span className="lynn-feature-card-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            {status != null ? (
              <Badge status={statusVariant}>{status}</Badge>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
