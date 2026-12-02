import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
import { ShellIcon } from '../AppShell/shellIcons.js';
import { Sparkline } from '../Sparkline/Sparkline.js';

export type KpiStatus = 'neutral' | 'success' | 'warning' | 'critical';
export type KpiSentiment = 'good' | 'bad' | 'neutral';
export type KpiDirection = 'up' | 'down' | 'flat';

export interface KpiTileProps {
  /** What the KPI is, for example "Average handle time". */
  label: string;
  /** The big value, already formatted. */
  value: ReactNode;
  /** Change versus the comparison period, for example "-8.2%". */
  delta?: string;
  /**
   * Arrow direction for the delta. Inferred from a leading `+` or `-` in
   * `delta` when omitted.
   */
  direction?: KpiDirection;
  /**
   * Whether the change is good, bad or neutral for the business. This colors
   * the delta and is spoken ("improving", "worsening"); it does not decide the
   * arrow, since a falling handle time is good.
   */
  sentiment?: KpiSentiment;
  /** What the number covers, for example "All voice queues". */
  scope?: string;
  /** The period, for example "Last 7 days". */
  period?: string;
  /**
   * Status tint: `success`, `warning`, `critical` or `neutral`. The tint is
   * paired with a status word (see `statusLabel`) so color is never alone.
   */
  status?: KpiStatus;
  /** Text for the status chip. Defaults to "On target", "At risk", "Off target". */
  statusLabel?: string;
  /** Trend data for an inline `Sparkline`, oldest first. */
  series?: number[];
  /** Accent for the sparkline. */
  tone?: AccentColor;
  /** Leading icon node. */
  icon?: ReactNode;
  /** Shows an edit control and handles it. Omit to hide. */
  onEdit?: () => void;
  /** Shows a remove control and handles it. Omit to hide. */
  onRemove?: () => void;
  /** Skeleton in place of the value. */
  loading?: boolean;
  className?: string;
  style?: CSSProperties;
}

const STATUS_WORD: Record<KpiStatus, string> = {
  neutral: '',
  success: 'On target',
  warning: 'At risk',
  critical: 'Off target',
};

function inferDirection(delta?: string): KpiDirection {
  if (!delta) return 'flat';
  const t = delta.trim();
  if (t.startsWith('-') || t.startsWith('−')) return 'down';
  if (t.startsWith('+')) return 'up';
  return 'flat';
}

/**
 * A KPI tile: label, big value, delta, scope, period and an optional status
 * tint and trend line. Also covers Lyra's Stat.
 *
 * Lynn-designed additions
 * (sparkline, warning status, loading) are not yet validated against product
 * designs. The delta carries an arrow and a spoken sentiment, and the tint
 * comes with a status chip, so meaning never rides on color alone.
 *
 * Usage: always give a `scope` and `period` so the number can be trusted, set
 * `sentiment` from the business meaning of the change (a drop in wait time is
 * `good`), and lay tiles out in a CSS grid of equal columns. Use `series` for a
 * trend and `loading` while the value is in flight.
 *
 * Don't: don't use the status tint alone to say good or bad, and don't put
 * more than one headline number in a tile. Don't pass a `value` you have not
 * formatted; the tile prints exactly what it is given.
 */
export function KpiTile(props: KpiTileProps) {
  const {
    label,
    value,
    delta,
    direction,
    sentiment = 'neutral',
    scope,
    period,
    status = 'neutral',
    statusLabel,
    series,
    tone = 'blue',
    icon,
    onEdit,
    onRemove,
    loading,
    className,
    style,
  } = props;

  const dir = direction ?? inferDirection(delta);
  const classes = ['lynn-kpi', `lynn-kpi-${status}`, className].filter(Boolean).join(' ');
  const meta = [scope, period].filter(Boolean).join(' · ');
  const statusText = statusLabel ?? STATUS_WORD[status];
  const sentimentWord =
    sentiment === 'good' ? 'improving' : sentiment === 'bad' ? 'worsening' : '';

  return (
    <article className={classes} style={style} aria-busy={loading || undefined}>
      <header className="lynn-kpi-head">
        {icon ? <span className="lynn-kpi-icon" aria-hidden="true">{icon}</span> : null}
        <h3 className="lynn-kpi-label">{label}</h3>
        {onEdit || onRemove ? (
          <span className="lynn-kpi-tools">
            {onEdit ? (
              <button type="button" className="lynn-kpi-tool" aria-label={`Edit ${label}`} onClick={onEdit}>
                <ShellIcon.Dots />
              </button>
            ) : null}
            {onRemove ? (
              <button type="button" className="lynn-kpi-tool" aria-label={`Remove ${label}`} onClick={onRemove}>
                <ShellIcon.Close />
              </button>
            ) : null}
          </span>
        ) : null}
      </header>
      {loading ? (
        <div className="lynn-kpi-skeleton" role="status">
          <span className="lynn-kpi-sr">Loading {label}</span>
        </div>
      ) : (
        <div className="lynn-kpi-main">
          <p className="lynn-kpi-value">{value}</p>
          {series && series.length > 1 ? (
            <Sparkline data={series} tone={tone} label={`${label} trend`} area />
          ) : null}
        </div>
      )}
      {!loading && (delta || statusText) ? (
        <div className="lynn-kpi-foot">
          {delta ? (
            <p className={`lynn-kpi-delta lynn-kpi-delta-${sentiment}`}>
              <span className="lynn-kpi-arrow" aria-hidden="true">
                {dir === 'up' ? <ShellIcon.ArrowUp /> : dir === 'down' ? <ShellIcon.ArrowDown /> : <ShellIcon.Minus />}
              </span>
              {delta}
              <span className="lynn-kpi-sr">
                {` ${dir === 'up' ? 'increase' : dir === 'down' ? 'decrease' : 'no change'}${sentimentWord ? `, ${sentimentWord}` : ''}`}
              </span>
            </p>
          ) : null}
          {statusText ? (
            <span className="lynn-kpi-status">
              {status === 'success' ? <ShellIcon.Check size={12} /> : status === 'neutral' ? null : <ShellIcon.Dot size={12} />}
              {statusText}
            </span>
          ) : null}
        </div>
      ) : null}
      {meta ? <p className="lynn-kpi-meta">{meta}</p> : null}
    </article>
  );
}
