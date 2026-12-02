import type { CSSProperties, ReactNode } from 'react';

export interface AttentionFilter {
  /** Stable id. `all` is the conventional unfiltered chip. */
  id: string;
  /** Chip label. */
  label: string;
  /** Count of items under this filter. */
  count: number;
}

export interface AttentionFeedProps {
  /** Heading of the feed, for example "Needs your attention". */
  title: string;
  /** Filter chips with counts. */
  filters: AttentionFilter[];
  /** Id of the active filter. The caller owns state. */
  activeFilter: string;
  /** Called with the filter id when a chip is chosen. */
  onFilterChange: (id: string) => void;
  /** The `AttentionItem` rows, already filtered by the caller. */
  children: ReactNode;
  /** Shown instead of the list when there are no children. */
  empty?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * `lynn/ai/attention-feed`
 *
 * The attention feed: a heading, count filter chips and a list of
 * `AttentionItem`s. The chips are toggle buttons (`aria-pressed`) and the list
 * is a real `ul`.
 *
 * Usage: filter the children yourself by `activeFilter` and pass only the
 * matching `AttentionItem`s. Give `empty` a sentence for the zero case.
 *
 * Don't: put anything but `AttentionItem` in the list, or use the filter
 * chips for navigation.
 */
export function AttentionFeed(props: AttentionFeedProps) {
  const { title, filters, activeFilter, onFilterChange, children, empty, className, style } = props;
  const classes = ['lynn-ai-feed', className].filter(Boolean).join(' ');
  const hasRows = Array.isArray(children) ? children.length > 0 : Boolean(children);
  return (
    <section className={classes} style={style} aria-label={title}>
      <header className="lynn-ai-feed-head">
        <h3 className="lynn-ai-feed-title">{title}</h3>
        <div className="lynn-ai-feed-filters" role="group" aria-label="Filter by category">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className="lynn-ai-filter"
              aria-pressed={f.id === activeFilter}
              onClick={() => onFilterChange(f.id)}
            >
              {f.label}
              <span className="lynn-ai-filter-count">{f.count}</span>
            </button>
          ))}
        </div>
      </header>
      {hasRows ? (
        <ul className="lynn-ai-feed-list">{children}</ul>
      ) : (
        <p className="lynn-ai-feed-empty">{empty ?? 'Nothing needs your attention.'}</p>
      )}
    </section>
  );
}
