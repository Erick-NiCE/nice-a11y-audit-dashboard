import type { CSSProperties, ReactNode } from 'react';
import type { LegendItem } from '../Legend/Legend.js';
import {
  ChartFrame,
  YAxis,
  formatCompact,
  formatFull,
  labelStride,
  niceScale,
  patternFill,
  seriesColor,
} from './chartKit.js';
import type { ChartSeries } from './chartKit.js';

export type { ChartSeries };

export type BarChartLayout = 'grouped' | 'stacked';
export type BarChartOrientation = 'vertical' | 'horizontal';

export interface BarChartProps {
  /** Category labels, one per bar group. */
  categories: string[];
  /** One or more series; each has one value per category. */
  series: ChartSeries[];
  /** `grouped` places series side by side, `stacked` piles them up. */
  layout?: BarChartLayout;
  /** `vertical` columns or `horizontal` bars (better for long labels and rankings). */
  orientation?: BarChartOrientation;
  /** Accessible name. Also the visible heading when `title` is omitted from view. */
  label: string;
  /** Visible heading above the chart. */
  title?: ReactNode;
  /** One line under the heading. */
  description?: ReactNode;
  /** Chart height in px. Width always fills the container. Default 240. */
  height?: number;
  /** Print each bar's value on it. Off by default. */
  showValues?: boolean;
  /** Format values for the axis labels, tooltip and table. */
  valueFormat?: (value: number) => string;
  /** Hatch series after the first so they differ by texture, not only hue. Default on. */
  patterns?: boolean;
  /** Show the legend. Default on when there is more than one series. */
  legend?: boolean;
  /** Show the data table under the chart instead of hiding it visually. */
  showTable?: boolean;
  loading?: boolean;
  /** Shown instead of the chart when there are no categories or every value is empty. */
  emptyText?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * An SVG bar chart: grouped or stacked, vertical or horizontal.
 *
 * Lynn-designed, not yet validated against product designs. Covers the
 * bar-chart need in Lyra's `chart-theme` and the Agentic dashboards, drawn in
 * house from Lynn tokens (no charting dependency).
 *
 * Series use the Lynn palette in a colorblind-safe order, and every series
 * after the first is hatched so no meaning rides on hue alone. Hover or focus
 * a bar for the tooltip; Tab enters the chart and the arrow keys, Home and End
 * move bar to bar (Escape dismisses the tooltip). A visually hidden data table
 * carries the same numbers for screen readers, and the chart reflows with its
 * container.
 *
 * Usage: pass `categories` plus `series`; keep to five series or fewer and put
 * long category names on `orientation="horizontal"`. Set `valueFormat` for
 * units, and `showValues` when the exact numbers matter more than the shape.
 * Use `loading` while data is in flight and `emptyText` for the zero state.
 *
 * Don't: don't stack series that are not parts of one whole, and don't start
 * an axis above zero (bars encode length). Every series needs `data` of the
 * same length as `categories`; missing values are treated as gaps.
 */
export function BarChart(props: BarChartProps) {
  const {
    categories,
    series,
    layout = 'grouped',
    orientation = 'vertical',
    label,
    title,
    description,
    height = 240,
    showValues = false,
    valueFormat = formatFull,
    patterns = true,
    legend,
    showTable,
    loading,
    emptyText,
    className,
    style,
  } = props;

  const horizontal = orientation === 'horizontal';
  const empty =
    categories.length === 0 ||
    series.length === 0 ||
    series.every((s) => s.data.every((v) => v == null));
  const stacked = layout === 'stacked';
  const showLegend = legend ?? series.length > 1;

  const items: LegendItem[] = series.map((s, i) => ({
    swatch: seriesColor(i, s.color),
    label: s.name,
  }));

  const rows = categories.map((c, ci) => [
    c,
    ...series.map((s) => (s.data[ci] == null ? '' : valueFormat(s.data[ci] as number))),
  ]);

  return (
    <ChartFrame
      kind="bar"
      label={label}
      title={title}
      description={description}
      height={height}
      legend={showLegend ? items : undefined}
      loading={loading}
      empty={empty}
      emptyText={emptyText}
      showTable={showTable}
      className={className}
      style={style}
      table={{ caption: label, head: ['Category', ...series.map((s) => s.name)], rows }}
    >
      {({ width, tabIndex, showTip, hideTip, uid }) => {
        const val = (si: number, ci: number) => series[si].data[ci] ?? 0;
        // Value domain.
        let lo = 0;
        let hi = 0;
        categories.forEach((_, ci) => {
          if (stacked) {
            let pos = 0;
            let neg = 0;
            series.forEach((_s, si) => {
              const v = val(si, ci);
              if (v >= 0) pos += v;
              else neg += v;
            });
            hi = Math.max(hi, pos);
            lo = Math.min(lo, neg);
          } else {
            series.forEach((_s, si) => {
              const v = val(si, ci);
              hi = Math.max(hi, v);
              lo = Math.min(lo, v);
            });
          }
        });
        const nice = niceScale(lo, hi === 0 && lo === 0 ? 1 : hi, 5);
        const longest = Math.max(...categories.map((c) => c.length), 1);
        const padTop = 12;
        const padBottom = horizontal ? 8 : 28;
        const padRight = showValues && horizontal ? 48 : 12;
        const padLeft = horizontal
          ? Math.min(160, Math.max(48, longest * 6.4 + 16))
          : Math.max(36, formatCompact(nice.max).length * 7 + 16);
        const plotW = Math.max(10, width - padLeft - padRight);
        const plotH = Math.max(10, height - padTop - padBottom);

        // Value scale along the value axis, band scale along the category axis.
        const vLen = horizontal ? plotW : plotH;
        const vScale = (v: number) => {
          const t = (v - nice.min) / (nice.max - nice.min || 1);
          return horizontal ? padLeft + t * vLen : padTop + plotH - t * vLen;
        };
        const cLen = horizontal ? plotH : plotW;
        const band = cLen / categories.length;
        const gap = Math.min(band * 0.3, 18);
        const groupW = Math.max(2, band - gap);
        const barW = stacked ? groupW : Math.max(2, groupW / series.length - 2);
        const zero = vScale(0);

        const stride = horizontal ? 1 : labelStride(categories.length, band, longest);
        let datumIndex = 0;

        return (
          <>
            <YAxis
              ticks={horizontal ? [] : nice.ticks}
              scale={vScale}
              left={padLeft}
              right={padLeft + plotW}
              format={formatCompact}
            />
            {horizontal ? (
              <g className="lynn-chart-axis" aria-hidden="true">
                {nice.ticks.map((t) => (
                  <g key={t}>
                    <line className="lynn-chart-grid" x1={vScale(t)} x2={vScale(t)} y1={padTop} y2={padTop + plotH} />
                    <text className="lynn-chart-tick" x={vScale(t)} y={padTop + plotH + 16} textAnchor="middle">
                      {formatCompact(t)}
                    </text>
                  </g>
                ))}
              </g>
            ) : null}
            {categories.map((c, ci) => {
              const start = (horizontal ? padTop : padLeft) + ci * band + gap / 2;
              let posAcc = 0;
              let negAcc = 0;
              const catTip = (cx: number, cy: number) =>
                showTip({
                  x: cx,
                  y: cy,
                  title: c,
                  rows: series.map((s, si) => ({
                    label: s.name,
                    value: s.data[ci] == null ? 'n/a' : valueFormat(s.data[ci] as number),
                    color: seriesColor(si, s.color),
                  })),
                });
              return (
                <g key={c + ci}>
                  {series.map((s, si) => {
                    const raw = s.data[ci];
                    if (raw == null) return null;
                    const v = raw;
                    const color = seriesColor(si, s.color);
                    let a: number;
                    let b: number;
                    if (stacked) {
                      if (v >= 0) {
                        a = vScale(posAcc);
                        b = vScale(posAcc + v);
                        posAcc += v;
                      } else {
                        a = vScale(negAcc);
                        b = vScale(negAcc + v);
                        negAcc += v;
                      }
                    } else {
                      a = zero;
                      b = vScale(v);
                    }
                    const off = stacked ? 0 : si * (groupW / series.length) + 1;
                    const idx = datumIndex++;
                    const rect = horizontal
                      ? { x: Math.min(a, b), y: start + off, width: Math.max(0, Math.abs(b - a)), height: barW }
                      : { x: start + off, y: Math.min(a, b), width: barW, height: Math.max(0, Math.abs(b - a)) };
                    const anchorX = horizontal ? rect.x + rect.width : rect.x + rect.width / 2;
                    const anchorY = horizontal ? rect.y + rect.height / 2 : rect.y;
                    const fmt = valueFormat(v);
                    return (
                      <g
                        key={si}
                        data-datum={idx}
                        tabIndex={tabIndex(idx)}
                        role="img"
                        aria-label={`${c}, ${s.name}: ${fmt}`}
                        onPointerEnter={() => catTip(anchorX, anchorY)}
                        onPointerLeave={hideTip}
                        onFocus={() => catTip(anchorX, anchorY)}
                        onBlur={hideTip}
                      >
                        <rect {...rect} rx={2} fill={color} className="lynn-chart-mark" />
                        {patterns && patternFill(uid, si) ? (
                          <rect {...rect} rx={2} fill={patternFill(uid, si)} pointerEvents="none" />
                        ) : null}
                        <rect {...rect} rx={2} className="lynn-chart-ring" />
                        {showValues && (!stacked || rect[horizontal ? 'width' : 'height'] > 16) ? (
                          <text
                            className="lynn-chart-value"
                            x={horizontal ? (stacked ? rect.x + rect.width / 2 : rect.x + rect.width + 6) : rect.x + rect.width / 2}
                            y={horizontal ? rect.y + rect.height / 2 : stacked ? rect.y + rect.height / 2 : rect.y - 5}
                            textAnchor={horizontal && !stacked ? 'start' : 'middle'}
                            dominantBaseline={horizontal || stacked ? 'middle' : 'auto'}
                            aria-hidden="true"
                          >
                            {formatCompact(v)}
                          </text>
                        ) : null}
                      </g>
                    );
                  })}
                  {horizontal ? (
                    <text className="lynn-chart-tick" x={padLeft - 8} y={start + groupW / 2} textAnchor="end" dominantBaseline="middle" aria-hidden="true">
                      {c.length > 22 ? `${c.slice(0, 21)}…` : c}
                    </text>
                  ) : ci % stride === 0 ? (
                    <text className="lynn-chart-tick" x={start + groupW / 2} y={padTop + plotH + 18} textAnchor="middle" aria-hidden="true">
                      {c}
                    </text>
                  ) : null}
                </g>
              );
            })}
            <line
              className="lynn-chart-baseline"
              x1={horizontal ? zero : padLeft}
              x2={horizontal ? zero : padLeft + plotW}
              y1={horizontal ? padTop : zero}
              y2={horizontal ? padTop + plotH : zero}
            />
          </>
        );
      }}
    </ChartFrame>
  );
}
