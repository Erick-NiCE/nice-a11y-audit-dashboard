import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
import { formatFull } from '../BarChart/chartKit.js';

export interface SparklineProps {
  /** Values in order, oldest first. At least two to draw a line. */
  data: number[];
  /** Accent for the line and fill. Default `blue`. */
  tone?: AccentColor;
  /** Width in px. Default 96. */
  width?: number;
  /** Height in px. Default 28. */
  height?: number;
  /** Fill under the line. */
  area?: boolean;
  /** Dot on the latest value. Default on. */
  showLast?: boolean;
  /** Describes what is plotted, for example "Handle time, last 14 days". */
  label?: string;
  /** Format values for the accessible summary. */
  valueFormat?: (value: number) => string;
  className?: string;
  style?: CSSProperties;
}

/**
 * A tiny axis-less trend line for dense layouts (KPI tiles, table cells).
 *
 * Lynn-designed, not yet validated against product designs. It is one image
 * with a text summary (first, latest, low, high, direction), not a set of
 * focusable points: a sparkline is a glance, and the figure it summarizes
 * should also be written out nearby.
 *
 * Usage: put it beside the number it explains, set `label` to say what it
 * plots, and keep the same `tone` rule across a screen.
 *
 * Don't: don't use it as the only place a trend appears, and don't expect
 * hover or keyboard detail; use `LineChart` when readers need exact values.
 */
export function Sparkline(props: SparklineProps) {
  const {
    data,
    tone = 'blue',
    width = 96,
    height = 28,
    area = false,
    showLast = true,
    label = 'Trend',
    valueFormat = formatFull,
    className,
    style,
  } = props;
  const gid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const classes = ['lynn-sparkline', className].filter(Boolean).join(' ');
  const color = `var(--lynn-color-${tone === 'electric-blue' ? 'electric-blue' : tone})`;
  if (data.length === 0) {
    return <span className={classes} style={{ width, height, ...style }} role="img" aria-label={`${label}: no data`} />;
  }
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pad = 3;
  const x = (i: number) => pad + (data.length === 1 ? (width - 2 * pad) / 2 : (i / (data.length - 1)) * (width - 2 * pad));
  const y = (v: number) => (max === min ? height / 2 : pad + (1 - (v - min) / (max - min)) * (height - 2 * pad));
  const line = data.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join('');
  const first = data[0];
  const last = data[data.length - 1];
  const dir = last > first ? 'up' : last < first ? 'down' : 'flat';
  const summary = `${label}: ${valueFormat(first)} to ${valueFormat(last)}, trending ${dir}, low ${valueFormat(min)}, high ${valueFormat(max)}`;
  return (
    <svg
      className={classes}
      style={style}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={summary}
    >
      {area ? (
        <>
          <defs>
            <linearGradient id={`${gid}-g`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.35" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line}L${x(data.length - 1)} ${height}L${x(0)} ${height}Z`} fill={`url(#${gid}-g)`} />
        </>
      ) : null}
      <path d={line} fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
      {showLast ? (
        <circle cx={x(data.length - 1)} cy={y(last)} r={2.5} fill={color} stroke="var(--lynn-color-card)" strokeWidth={1} />
      ) : null}
    </svg>
  );
}
