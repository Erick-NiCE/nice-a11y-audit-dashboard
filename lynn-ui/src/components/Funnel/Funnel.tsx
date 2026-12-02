import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
import { ChartFrame, formatFull } from '../BarChart/chartKit.js';

export interface FunnelStage {
  label: string;
  value: number;
}

export interface FunnelProps {
  /** Stages in order, widest first. */
  stages: FunnelStage[];
  /** Accessible name. */
  label: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Accent for the bars. Default `blue`. */
  tone?: AccentColor;
  /** Format values for labels, tooltip and table. */
  valueFormat?: (value: number) => string;
  /** Show the data table under the chart instead of hiding it visually. */
  showTable?: boolean;
  loading?: boolean;
  emptyText?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * An SVG funnel: stages narrowing by how many made it through.
 *
 * Lynn-designed, not yet validated against product designs. Each stage prints
 * its value, its share of the first stage and its step-to-step conversion, so
 * width is never the only carrier of meaning. Stages are keyboard stops (Tab
 * in, arrows or Home and End to move, Escape dismisses the tooltip) and a
 * hidden data table repeats the numbers.
 *
 * Usage: use for ordered steps where each is a subset of the one before
 * (visits, sign-ups, activations). Order stages widest first.
 *
 * Don't: don't use it for stages that are not subsets of each other (a
 * `BarChart` is honest there), and don't pass a stage larger than the one
 * before it.
 */
export function Funnel(props: FunnelProps) {
  const {
    stages,
    label,
    title,
    description,
    tone = 'blue',
    valueFormat = formatFull,
    showTable,
    loading,
    emptyText,
    className,
    style,
  } = props;
  const first = stages[0]?.value ?? 0;
  const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 1000) / 10}%` : 'n/a');
  const rowH = 44;
  const color = `var(--lynn-color-${tone})`;

  return (
    <ChartFrame
      kind="funnel"
      label={label}
      title={title}
      description={description}
      height={Math.max(1, stages.length) * rowH}
      loading={loading}
      empty={stages.length === 0 || first <= 0}
      emptyText={emptyText}
      showTable={showTable}
      className={className}
      style={style}
      table={{
        caption: label,
        head: ['Stage', 'Value', 'Of first stage', 'From previous stage'],
        rows: stages.map((s, i) => [s.label, valueFormat(s.value), pct(s.value, first), i === 0 ? '' : pct(s.value, stages[i - 1].value)]),
      }}
    >
      {({ width, tabIndex, showTip, hideTip }) => {
        const longest = Math.max(...stages.map((s) => s.label.length), 1);
        const padLeft = Math.min(150, longest * 6.8 + 12);
        const padRight = 150;
        const barArea = Math.max(40, width - padLeft - padRight);
        const cx = padLeft + barArea / 2;
        return (
          <>
            {stages.map((s, i) => {
              const w = Math.max(6, (s.value / first) * barArea);
              const y = i * rowH + 6;
              const h = rowH - 12;
              const prev = i === 0 ? null : pct(s.value, stages[i - 1].value);
              const tip = () =>
                showTip({
                  x: cx,
                  y,
                  title: s.label,
                  rows: [
                    { label: 'Value', value: valueFormat(s.value) },
                    { label: 'Of first stage', value: pct(s.value, first) },
                    ...(prev ? [{ label: 'From previous', value: prev }] : []),
                  ],
                });
              const alpha = 1 - (i / Math.max(1, stages.length)) * 0.45;
              return (
                <g
                  key={s.label + i}
                  data-datum={i}
                  tabIndex={tabIndex(i)}
                  role="img"
                  aria-label={`${s.label}: ${valueFormat(s.value)}, ${pct(s.value, first)} of first stage${prev ? `, ${prev} of previous stage` : ''}`}
                  onPointerEnter={tip}
                  onPointerLeave={hideTip}
                  onFocus={tip}
                  onBlur={hideTip}
                >
                  <rect x={0} y={i * rowH} width={width} height={rowH} fill="transparent" />
                  <text className="lynn-chart-tick" x={padLeft - 10} y={y + h / 2} textAnchor="end" dominantBaseline="middle" aria-hidden="true">
                    {s.label}
                  </text>
                  <rect x={cx - w / 2} y={y} width={w} height={h} rx={6} fill={color} fillOpacity={alpha} className="lynn-chart-mark" />
                  <rect x={cx - w / 2} y={y} width={w} height={h} rx={6} className="lynn-chart-ring" />
                  <text x={width - padRight + 14} y={y + h / 2 - 6} dominantBaseline="middle" className="lynn-chart-value" aria-hidden="true">
                    {valueFormat(s.value)}
                  </text>
                  <text x={width - padRight + 14} y={y + h / 2 + 9} dominantBaseline="middle" className="lynn-chart-tick" aria-hidden="true">
                    {i === 0 ? '100% of first' : `${pct(s.value, first)} · ${prev} of prev`}
                  </text>
                </g>
              );
            })}
          </>
        );
      }}
    </ChartFrame>
  );
}
