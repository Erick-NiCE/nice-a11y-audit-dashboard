import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
import { ChartFrame, formatFull, labelStride } from '../BarChart/chartKit.js';

export interface HeatmapProps {
  /** Row labels, top to bottom. */
  rows: string[];
  /** Column labels, left to right. */
  columns: string[];
  /** `values[row][column]`. `null` draws an empty cell. */
  values: (number | null)[][];
  /** Accessible name. */
  label: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Accent the intensity ramps toward. Default `blue`. */
  tone?: AccentColor;
  /** Print each cell's value in it. Default on. */
  showValues?: boolean;
  /** Format values for cells, tooltip and table. */
  valueFormat?: (value: number) => string;
  /** Show the data table under the chart instead of hiding it visually. */
  showTable?: boolean;
  loading?: boolean;
  emptyText?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * An SVG heatmap: a grid of cells whose intensity encodes a value.
 *
 * Lynn-designed, not yet validated against product designs. Intensity is one
 * accent ramping up from the card surface, and values are printed in the cells
 * (turn `showValues` off only when cells get too small), so a reader never
 * has to decode shade alone. Tab enters the grid and the arrow keys move cell
 * to cell in two dimensions (Home and End jump to the row ends, Escape
 * dismisses the tooltip). A hidden data table carries the numbers.
 *
 * Usage: use for two categorical axes and one measure, such as hour by day or
 * queue by channel. Give it a stable `tone` and the same `valueFormat` as the
 * rest of the screen.
 *
 * Don't: don't use more than one hue or a diverging scale here, and don't
 * rely on the legend ramp to read exact values.
 */
export function Heatmap(props: HeatmapProps) {
  const {
    rows,
    columns,
    values,
    label,
    title,
    description,
    tone = 'blue',
    showValues = true,
    valueFormat = formatFull,
    showTable,
    loading,
    emptyText,
    className,
    style,
  } = props;
  const accent = `var(--lynn-color-${tone})`;
  const flat = values.flat().filter((v): v is number => v != null);
  const min = flat.length ? Math.min(...flat) : 0;
  const max = flat.length ? Math.max(...flat) : 1;
  const cellH = 34;
  const height = 30 + rows.length * cellH + 34;
  const intensity = (v: number) => (max === min ? 0.6 : (v - min) / (max - min));
  const fillFor = (t: number) =>
    `color-mix(in srgb, ${accent} ${Math.round(8 + t * 82)}%, var(--lynn-color-card))`;

  return (
    <ChartFrame
      kind="heatmap"
      label={label}
      title={title}
      description={description}
      height={height}
      loading={loading}
      empty={rows.length === 0 || columns.length === 0 || flat.length === 0}
      emptyText={emptyText}
      showTable={showTable}
      className={className}
      style={style}
      table={{
        caption: label,
        head: ['Row', ...columns],
        rows: rows.map((r, ri) => [r, ...columns.map((_, ci) => (values[ri]?.[ci] == null ? '' : valueFormat(values[ri][ci] as number)))]),
      }}
    >
      {({ width, tabIndex, showTip, hideTip, uid }) => {
        const longest = Math.max(...rows.map((r) => r.length), 1);
        const padLeft = Math.min(140, longest * 6.6 + 16);
        const padTop = 26;
        const plotW = Math.max(10, width - padLeft - 4);
        const cellW = plotW / columns.length;
        const stride = labelStride(columns.length, cellW, Math.max(...columns.map((c) => c.length), 1));
        const cols = columns.length;

        const onKey = (e: KeyboardEvent<SVGGElement>, r: number, c: number) => {
          let nr = r;
          let nc = c;
          if (e.key === 'ArrowRight') nc = Math.min(cols - 1, c + 1);
          else if (e.key === 'ArrowLeft') nc = Math.max(0, c - 1);
          else if (e.key === 'ArrowDown') nr = Math.min(rows.length - 1, r + 1);
          else if (e.key === 'ArrowUp') nr = Math.max(0, r - 1);
          else if (e.key === 'Home') nc = 0;
          else if (e.key === 'End') nc = cols - 1;
          else return;
          e.preventDefault();
          e.currentTarget.ownerSVGElement
            ?.querySelector<SVGElement>(`[data-datum="${nr * cols + nc}"]`)
            ?.focus();
        };

        return (
          <>
            {columns.map((c, ci) =>
              ci % stride === 0 ? (
                <text key={c + ci} className="lynn-chart-tick" x={padLeft + ci * cellW + cellW / 2} y={padTop - 9} textAnchor="middle" aria-hidden="true">
                  {c}
                </text>
              ) : null
            )}
            {rows.map((r, ri) => (
              <g key={r + ri}>
                <text className="lynn-chart-tick" x={padLeft - 8} y={padTop + ri * cellH + cellH / 2} textAnchor="end" dominantBaseline="middle" aria-hidden="true">
                  {r}
                </text>
                {columns.map((c, ci) => {
                  const v = values[ri]?.[ci] ?? null;
                  const idx = ri * cols + ci;
                  const x = padLeft + ci * cellW + 1;
                  const y = padTop + ri * cellH + 1;
                  const w = Math.max(1, cellW - 2);
                  const t = v == null ? 0 : intensity(v);
                  const tip = () =>
                    showTip({
                      x: x + w / 2,
                      y,
                      title: `${r}, ${c}`,
                      rows: [{ label: 'Value', value: v == null ? 'n/a' : valueFormat(v) }],
                    });
                  return (
                    <g
                      key={c + ci}
                      data-datum={idx}
                      tabIndex={tabIndex(idx)}
                      role="img"
                      aria-label={`${r}, ${c}: ${v == null ? 'no data' : valueFormat(v)}`}
                      onKeyDown={(e) => onKey(e, ri, ci)}
                      onPointerEnter={tip}
                      onPointerLeave={hideTip}
                      onFocus={tip}
                      onBlur={hideTip}
                    >
                      <rect x={x} y={y} width={w} height={cellH - 2} rx={4} style={{ fill: v == null ? 'transparent' : fillFor(t) }} stroke={v == null ? 'var(--lynn-color-border)' : 'none'} strokeDasharray={v == null ? '3 3' : undefined} className="lynn-chart-mark" />
                      {showValues && v != null && w > 26 ? (
                        <text x={x + w / 2} y={y + (cellH - 2) / 2} textAnchor="middle" dominantBaseline="middle" aria-hidden="true" className="lynn-chart-value" style={{ fill: t > 0.62 ? 'var(--lynn-color-bg)' : 'var(--lynn-color-text)' }}>
                          {formatCompactCell(v, valueFormat)}
                        </text>
                      ) : null}
                      <rect x={x} y={y} width={w} height={cellH - 2} rx={4} className="lynn-chart-ring" />
                    </g>
                  );
                })}
              </g>
            ))}
            <g aria-hidden="true">
              <text className="lynn-chart-tick" x={padLeft} y={height - 8}>
                {valueFormat(min)}
              </text>
              <defs>
                <linearGradient id={`${uid}-ramp`} x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor={fillFor(0)} />
                  <stop offset="1" stopColor={fillFor(1)} />
                </linearGradient>
              </defs>
              <rect x={padLeft + 48} y={height - 18} width={Math.min(160, plotW - 100)} height={8} rx={4} style={{ fill: `url(#${uid}-ramp)` }} />
              <text className="lynn-chart-tick" x={padLeft + 48 + Math.min(160, plotW - 100) + 8} y={height - 8}>
                {valueFormat(max)}
              </text>
            </g>
          </>
        );
      }}
    </ChartFrame>
  );
}

function formatCompactCell(v: number, f: (n: number) => string) {
  const s = f(v);
  return s;
}
