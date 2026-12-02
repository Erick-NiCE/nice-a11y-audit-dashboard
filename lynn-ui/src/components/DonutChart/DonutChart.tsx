import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import {
  ChartFrame,
  formatFull,
  patternFill,
  seriesColor,
} from '../BarChart/chartKit.js';

export interface DonutDatum {
  label: string;
  value: number;
  /** Any CSS color. Defaults to the Lynn palette in order. */
  color?: string;
}

export interface DonutChartProps {
  /** The slices. Zero and negative values are dropped. */
  data: DonutDatum[];
  /** Accessible name. */
  label: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Chart height in px; the ring is sized to fit. Default 220. */
  height?: number;
  /** Big text in the hole. Defaults to the total. */
  centerValue?: ReactNode;
  /** Small text under the center value. Defaults to "Total". */
  centerLabel?: ReactNode;
  /** Format values for tooltip, legend and table. */
  valueFormat?: (value: number) => string;
  /** Hatch slices after the first so they differ by texture. Default on. */
  patterns?: boolean;
  /** Show the legend (with each slice's share). Default on. */
  legend?: boolean;
  /** Show the data table under the chart instead of hiding it visually. */
  showTable?: boolean;
  loading?: boolean;
  emptyText?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const TAU = Math.PI * 2;

function arc(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const p = (r: number, a: number) => `${cx + r * Math.sin(a)} ${cy - r * Math.cos(a)}`;
  return `M${p(r1, a0)}A${r1} ${r1} 0 ${large} 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 ${large} 0 ${p(r0, a0)}Z`;
}

/**
 * An SVG donut chart for parts of a whole.
 *
 * Lynn-designed, not yet validated against product designs. Slices carry a
 * hatch texture after the first and the legend prints each share, so nothing
 * depends on hue alone. Each slice is a keyboard stop (Tab in, arrows or Home
 * and End to move, Escape dismisses the tooltip), and a hidden data table
 * gives screen readers the same numbers.
 *
 * Usage: use for five slices or fewer that sum to a meaningful total; put the
 * headline number in `centerValue`. Pass `valueFormat` for units.
 *
 * Don't: don't use it to compare values across categories (use a `BarChart`),
 * and don't pass dozens of tiny slices; group the tail into an "Other" slice.
 */
export function DonutChart(props: DonutChartProps) {
  const {
    data,
    label,
    title,
    description,
    height = 220,
    centerValue,
    centerLabel = 'Total',
    valueFormat = formatFull,
    patterns = true,
    legend = true,
    showTable,
    loading,
    emptyText,
    className,
    style,
  } = props;

  const slices = data.filter((d) => d.value > 0);
  const total = slices.reduce((a, d) => a + d.value, 0);
  const pct = (v: number) => `${Math.round((v / total) * 100)}%`;
  const [active, setActive] = useState<number | null>(null);

  return (
    <ChartFrame
      kind="donut"
      label={label}
      title={title}
      description={description}
      height={height}
      legend={
        legend && total > 0
          ? slices.map((d, i) => ({
              swatch: seriesColor(i, d.color),
              label: `${d.label} ${pct(d.value)}`,
            }))
          : undefined
      }
      loading={loading}
      empty={total === 0}
      emptyText={emptyText}
      showTable={showTable}
      className={className}
      style={style}
      table={{
        caption: label,
        head: ['Slice', 'Value', 'Share'],
        rows: slices.map((d) => [d.label, valueFormat(d.value), total ? pct(d.value) : '']),
      }}
    >
      {({ width, height: h, tabIndex, showTip, hideTip, uid }) => {
        const size = Math.min(width, h);
        const cx = width / 2;
        const cy = h / 2;
        const r1 = size / 2 - 6;
        const r0 = r1 * 0.64;
        const gap = slices.length > 1 ? 0.025 : 0;
        let acc = 0;
        return (
          <>
            {slices.map((d, i) => {
              const frac = d.value / total;
              const a0 = acc * TAU + gap / 2;
              const a1 = Math.min((acc + frac) * TAU - gap / 2, TAU - 0.0001);
              const mid = (a0 + a1) / 2;
              acc += frac;
              const color = seriesColor(i, d.color);
              const grow = active === i ? 4 : 0;
              const tip = () => {
                setActive(i);
                showTip({
                  x: cx + (r1 + 4) * Math.sin(mid),
                  y: cy - (r1 + 4) * Math.cos(mid),
                  title: d.label,
                  rows: [
                    { label: 'Value', value: valueFormat(d.value), color },
                    { label: 'Share', value: pct(d.value) },
                  ],
                });
              };
              const off = () => {
                setActive(null);
                hideTip();
              };
              const path = arc(cx, cy, r0, r1 + grow, a0, a1);
              return (
                <g
                  key={d.label + i}
                  data-datum={i}
                  tabIndex={tabIndex(i)}
                  role="img"
                  aria-label={`${d.label}: ${valueFormat(d.value)}, ${pct(d.value)}`}
                  onPointerEnter={tip}
                  onPointerLeave={off}
                  onFocus={tip}
                  onBlur={off}
                >
                  <path d={path} fill={color} className="lynn-chart-mark" />
                  {patterns && patternFill(uid, i) ? (
                    <path d={path} fill={patternFill(uid, i)} pointerEvents="none" />
                  ) : null}
                  <path d={path} className="lynn-chart-ring" />
                </g>
              );
            })}
            <g aria-hidden="true" pointerEvents="none">
              <text x={cx} y={cy - 2} textAnchor="middle" className="lynn-donut-center">
                {centerValue ?? valueFormat(total)}
              </text>
              <text x={cx} y={cy + 16} textAnchor="middle" className="lynn-chart-tick">
                {centerLabel}
              </text>
            </g>
          </>
        );
      }}
    </ChartFrame>
  );
}
