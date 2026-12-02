import type { CSSProperties, ReactNode } from 'react';
import type { RecommendedActionCardProps } from '../RecommendedActionCard/RecommendedActionCard.js';
export interface BriefingStat {
    /** What is measured. */
    label: string;
    /** The value, formatted. */
    value: string;
    /** Tint of the chip. The words carry the meaning; the tint is secondary. */
    tone?: 'neutral' | 'critical' | 'success';
}
export interface AiBriefingCardProps {
    /** Label next to the sparkle. Defaults to "AI briefing". */
    label?: string;
    /** The narrative. Pass a `StreamingText` while it generates. */
    narrative: ReactNode;
    /** Stat chips under the narrative. */
    stats?: BriefingStat[];
    /** Recommended actions, rendered under "Recommended actions". */
    actions?: RecommendedActionCardProps[];
    /** Called when refresh is activated. Omit to hide the refresh button. */
    onRefresh?: () => void;
    /** Start collapsed. Seeded once; remount to change. */
    defaultCollapsed?: boolean;
    /** True while regenerating: the label shimmers and the region is `aria-busy`. */
    refreshing?: boolean;
    /** Where the briefing came from, as a caption. */
    sourcesNote?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/briefing-card`
 *
 * The AI briefing: label, narrative, stat chips and recommended actions on the
 * AI gradient surface.
 *
 * Usage: top of Home, Opportunities and Analyze. It is the one place the
 * gradient surface is used on a page. Put a `StreamingText` in `narrative`
 * while it generates, and always fill `sourcesNote`.
 *
 * Don't: use the gradient surface on generic cards, or show a briefing with
 * no way to see where it came from.
 */
export declare function AiBriefingCard(props: AiBriefingCardProps): import("react").JSX.Element;
