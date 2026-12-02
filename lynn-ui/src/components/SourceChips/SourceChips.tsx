import type { CSSProperties } from 'react';

export interface SourceItem {
  /** Stable id. */
  id: string;
  /** Visible name, for example "Conversations". */
  label: string;
}

export interface SourceChipsProps {
  /** Datasets the answer is based on. */
  sources: SourceItem[];
  /** Time range chip text, for example "Last 30 days". */
  timeRange?: string;
  /** Called when "See more details" is activated. Omit to hide it. */
  onSeeMore?: () => void;
  /** Lead-in text. Defaults to "Based on". */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/source-chips`
 *
 * The provenance row under an answer: "Based on", one chip per dataset, a
 * time range, and a "See more details" link.
 *
 * Usage: under every assistant answer that makes a claim about data. List
 * only what the answer actually used.
 *
 * Don't: leave it out when the answer cites data, or pad it with sources the
 * answer did not use. A provenance row that over-claims is worse than none.
 */
export function SourceChips(props: SourceChipsProps) {
  const {
    sources,
    timeRange,
    onSeeMore,
    label = 'Based on',
    className,
    style,
  } = props;
  const classes = ['lynn-ai-sources', className].filter(Boolean).join(' ');
  return (
    <div className={classes} style={style}>
      <span className="lynn-ai-sources-lead">{label}</span>
      <ul className="lynn-ai-sources-list">
        {sources.map((s) => (
          <li key={s.id} className="lynn-ai-sources-chip">
            {s.label}
          </li>
        ))}
        {timeRange ? (
          <li className="lynn-ai-sources-chip lynn-ai-sources-chip-time">{timeRange}</li>
        ) : null}
      </ul>
      {onSeeMore ? (
        <button type="button" className="lynn-ai-link" onClick={onSeeMore}>
          See more details
        </button>
      ) : null}
    </div>
  );
}
