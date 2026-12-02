import { useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AiLabel } from '../AiLabel/AiLabel.js';
import { AiIconAlert, AiIconCheck, AiIconChevronDown, AiIconChevronUp, AiIconRefresh } from '../AiLabel/aiIcons.js';
import { RecommendedActionCard } from '../RecommendedActionCard/RecommendedActionCard.js';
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
export function AiBriefingCard(props: AiBriefingCardProps) {
  const {
    label = 'AI briefing',
    narrative,
    stats,
    actions,
    onRefresh,
    defaultCollapsed = false,
    refreshing = false,
    sourcesNote,
    className,
    style,
  } = props;
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const bodyId = useId();
  const classes = ['lynn-ai-briefing', 'lynn-ai-surface', className].filter(Boolean).join(' ');

  return (
    <section className={classes} style={style} aria-label={label} aria-busy={refreshing}>
      <header className="lynn-ai-briefing-head">
        <AiLabel shimmer={refreshing}>{label}</AiLabel>
        <span className="lynn-ai-briefing-tools">
          {onRefresh ? (
            <button
              type="button"
              className="lynn-ai-iconbtn"
              aria-label="Refresh briefing"
              onClick={onRefresh}
              disabled={refreshing}
            >
              <AiIconRefresh />
            </button>
          ) : null}
          <button
            type="button"
            className="lynn-ai-iconbtn"
            aria-label={collapsed ? 'Expand briefing' : 'Collapse briefing'}
            aria-expanded={!collapsed}
            aria-controls={bodyId}
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? <AiIconChevronDown /> : <AiIconChevronUp />}
          </button>
        </span>
      </header>
      <div id={bodyId} className="lynn-ai-briefing-body" hidden={collapsed} aria-live="polite">
        <div className="lynn-ai-briefing-narrative">{narrative}</div>
        {stats && stats.length > 0 ? (
          <ul className="lynn-ai-briefing-stats">
            {stats.map((s) => (
              <li key={s.label} className={`lynn-ai-stat lynn-ai-stat-${s.tone ?? 'neutral'}`}>
                {s.tone === 'critical' ? <AiIconAlert size={12} /> : null}
                {s.tone === 'success' ? <AiIconCheck size={12} /> : null}
                <strong>{s.value}</strong> {s.label}
                {s.tone === 'critical' ? <span className="lynn-visually-hidden"> (needs attention)</span> : null}
                {s.tone === 'success' ? <span className="lynn-visually-hidden"> (on track)</span> : null}
              </li>
            ))}
          </ul>
        ) : null}
        {actions && actions.length > 0 ? (
          <div className="lynn-ai-briefing-actions">
            <h3 className="lynn-ai-briefing-sub">Recommended actions</h3>
            {actions.map((a) => (
              <RecommendedActionCard key={a.title} {...a} />
            ))}
          </div>
        ) : null}
        {sourcesNote ? <p className="lynn-ai-briefing-sources">{sourcesNote}</p> : null}
      </div>
    </section>
  );
}
