/*!
 * Internal chart kit shared by the shell group's SVG charts (BarChart,
 * LineChart, AreaChart, DonutChart, Heatmap, Funnel). Not re-exported from
 * the package. Lynn-designed, not yet validated against product designs.
 *
 * What it gives every chart: a measured width (ResizeObserver, so charts
 * reflow with their container), a shared legend/tooltip/empty/loading frame, a
 * visually hidden data table for screen readers, roving keyboard focus over
 * the data marks, and the non-color cues (marker shapes, dash patterns,
 * fill hatching) that keep series distinguishable without hue.
 */
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { Legend } from '../Legend/Legend.js';
import type { LegendItem } from '../Legend/Legend.js';
import { ShellIcon } from '../AppShell/shellIcons.js';

/** Series colors, in order. Chosen to stay apart under the common color
 *  vision deficiencies (blue / coral / emerald / violet / teal) and redefined
 *  per theme by tokens, so they hold contrast in `light` too. */
export const SERIES_COLORS = [
  'var(--lynn-color-blue)',
  'var(--lynn-color-coral)',
  'var(--lynn-color-emerald)',
  'var(--lynn-color-lynn)',
  'var(--lynn-color-teal)',
];

/** Line dash per series index (empty = solid). */
export const SERIES_DASHES = ['', '7 4', '2 4', '10 4 2 4', '4 2'];

export type MarkerShape = 'circle' | 'square' | 'triangle' | 'diamond' | 'cross';
export const MARKERS: MarkerShape[] = ['circle', 'square', 'triangle', 'diamond', 'cross'];

export function seriesColor(i: number, override?: string): string {
  return override ?? SERIES_COLORS[i % SERIES_COLORS.length];
}

export interface ChartSeries {
  /** Stable id. Defaults to the series name. */
  id?: string;
  name: string;
  /** One value per category. `null` leaves a gap. */
  data: (number | null)[];
  /** Any CSS color. Defaults to the Lynn palette in order. */
  color?: string;
}

const compact = new Intl.NumberFormat(undefined, {
  notation: 'compact',
  maximumFractionDigits: 1,
});
export const formatCompact = (n: number) => compact.format(n);
export const formatFull = (n: number) => n.toLocaleString();

/** Round a value range to tidy tick values. */
export function niceScale(min: number, max: number, count = 5) {
  if (min === max) {
    if (max === 0) max = 1;
    else if (min > 0) min = 0;
    else max = 0;
  }
  const rough = (max - min) / Math.max(1, count);
  const pow = Math.pow(10, Math.floor(Math.log10(rough)));
  const frac = rough / pow;
  const step = (frac < 1.5 ? 1 : frac < 3 ? 2 : frac < 7 ? 5 : 10) * pow;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) {
    ticks.push(Math.round(v / step) * step);
  }
  return { min: lo, max: hi, ticks };
}

/** Width of an element, tracked with a ResizeObserver. */
export function useMeasuredWidth<T extends HTMLElement>(initial = 480) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(initial);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const w = Math.floor(el.getBoundingClientRect().width);
      if (w > 0) setWidth(w);
    };
    read();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/** A marker glyph centered on (x, y). */
export function Marker(props: {
  shape: MarkerShape;
  x: number;
  y: number;
  r?: number;
  color: string;
}) {
  const { shape, x, y, r = 4, color } = props;
  const common = {
    fill: color,
    stroke: 'var(--lynn-color-card)',
    strokeWidth: 1.5,
  };
  switch (shape) {
    case 'square':
      return <rect x={x - r} y={y - r} width={r * 2} height={r * 2} {...common} />;
    case 'triangle':
      return (
        <path d={`M${x} ${y - r - 1}L${x + r + 1} ${y + r}L${x - r - 1} ${y + r}Z`} {...common} />
      );
    case 'diamond':
      return <path d={`M${x} ${y - r - 1}L${x + r + 1} ${y}L${x} ${y + r + 1}L${x - r - 1} ${y}Z`} {...common} />;
    case 'cross':
      return (
        <path
          d={`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
        />
      );
    default:
      return <circle cx={x} cy={y} r={r} {...common} />;
  }
}

/** Hatching overlays, so adjacent series differ by texture as well as hue. */
export function PatternDefs({ id }: { id: string }) {
  const line = {
    stroke: 'var(--lynn-color-bg)',
    strokeOpacity: 0.6,
    strokeWidth: 1.6,
  };
  return (
    <defs>
      <pattern id={`${id}-p1`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" {...line} />
      </pattern>
      <pattern id={`${id}-p2`} width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.3" fill="var(--lynn-color-bg)" fillOpacity="0.6" />
      </pattern>
      <pattern id={`${id}-p3`} width="6" height="6" patternUnits="userSpaceOnUse">
        <line x1="0" y1="3" x2="6" y2="3" {...line} />
      </pattern>
      <pattern id={`${id}-p4`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" {...line} />
        <line x1="0" y1="0" x2="7" y2="0" {...line} />
      </pattern>
    </defs>
  );
}

/** `url(#...)` of the hatch for series `i`, or undefined for the plain first one. */
export function patternFill(id: string, i: number): string | undefined {
  const n = i % 5;
  return n === 0 ? undefined : `url(#${id}-p${n})`;
}

export interface TipRow {
  label: string;
  value: string;
  color?: string;
  shape?: MarkerShape;
}

export interface TipState {
  x: number;
  y: number;
  title?: string;
  rows: TipRow[];
}

export interface ChartTable {
  caption: string;
  head: string[];
  rows: (string | number)[][];
}

export interface FrameApi {
  width: number;
  height: number;
  /** Roving tabindex for datum `i` (0 for the current one, else -1). */
  tabIndex: (i: number) => 0 | -1;
  showTip: (tip: TipState) => void;
  hideTip: () => void;
  /** Hatch pattern prefix, unique per chart instance. */
  uid: string;
}

export interface ChartFrameProps {
  /** Accessible name of the chart; also the visible heading when `title` is set. */
  label: string;
  title?: ReactNode;
  description?: ReactNode;
  height?: number;
  legend?: LegendItem[];
  loading?: boolean;
  empty?: boolean;
  emptyText?: ReactNode;
  table: ChartTable;
  /** Show the data table under the chart instead of hiding it visually. */
  showTable?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Extra class on the figure for chart-specific styling. */
  kind: string;
  children: (api: FrameApi) => ReactNode;
  /** Drawn in the SVG's place on the right of a donut etc. (unused by default). */
  aside?: ReactNode;
}

/**
 * Shared frame: heading, SVG viewport, legend, tooltip, hidden table, and the
 * loading/empty states. Charts draw only their marks inside `children`.
 */
export function ChartFrame(props: ChartFrameProps) {
  const {
    label,
    title,
    description,
    height = 240,
    legend,
    loading,
    empty,
    emptyText = 'No data to show',
    table,
    showTable,
    className,
    style,
    kind,
    children,
    aside,
  } = props;
  const [wrapRef, width] = useMeasuredWidth<HTMLDivElement>();
  const [tip, setTip] = useState<TipState | null>(null);
  const [rov, setRov] = useState(0);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const svgRef = useRef<SVGSVGElement>(null);

  const showTip = useCallback((t: TipState) => setTip(t), []);
  const hideTip = useCallback(() => setTip(null), []);

  // WCAG 1.4.13: the tooltip is dismissible without moving focus or pointer.
  useEffect(() => {
    if (!tip) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setTip(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [tip]);

  const onFocusCapture = (e: React.FocusEvent) => {
    const idx = (e.target as Element).getAttribute?.('data-datum');
    if (idx != null) setRov(Number(idx));
  };

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(e.key) || e.defaultPrevented) return;
    const items = Array.from(
      svgRef.current?.querySelectorAll<SVGElement>('[data-datum]') ?? []
    );
    if (items.length === 0) return;
    const cur = items.findIndex((n) => n === document.activeElement);
    let next = cur;
    if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = Math.min(items.length - 1, cur + 1);
    else next = Math.max(0, cur - 1);
    e.preventDefault();
    items[next]?.focus();
  };

  const api: FrameApi = {
    width,
    height,
    tabIndex: (i) => (i === rov ? 0 : -1),
    showTip,
    hideTip,
    uid,
  };

  const left = Math.min(Math.max(tip?.x ?? 0, 96), Math.max(96, width - 96));
  const classes = ['lynn-chart', `lynn-chart-${kind}`, className].filter(Boolean).join(' ');

  return (
    <figure className={classes} style={style} aria-busy={loading || undefined}>
      {title || description ? (
        <figcaption className="lynn-chart-head">
          {title ? <span className="lynn-chart-title">{title}</span> : null}
          {description ? <span className="lynn-chart-desc">{description}</span> : null}
        </figcaption>
      ) : null}
      <div className="lynn-chart-body">
        <div className="lynn-chart-plot" ref={wrapRef} style={{ height }}>
          {loading ? (
            <div className="lynn-chart-state lynn-chart-loading" role="status">
              <span className="lynn-chart-shimmer" aria-hidden="true" />
              <span className="lynn-chart-sr">Loading {label}</span>
            </div>
          ) : empty ? (
            <div className="lynn-chart-state lynn-chart-empty">
              <ShellIcon.Inbox />
              <span>{emptyText}</span>
            </div>
          ) : (
            <>
              <svg
                ref={svgRef}
                className="lynn-chart-svg"
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
                role="group"
                aria-label={label}
                onKeyDown={onKeyDown}
                onFocusCapture={onFocusCapture}
              >
                <PatternDefs id={uid} />
                {children(api)}
              </svg>
              {tip ? (
                <div
                  className="lynn-chart-tip"
                  style={{ left, top: tip.y }}
                  aria-hidden="true"
                >
                  {tip.title ? <div className="lynn-chart-tip-title">{tip.title}</div> : null}
                  {tip.rows.map((r, i) => (
                    <div className="lynn-chart-tip-row" key={i}>
                      {r.color ? (
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                          <Marker shape={r.shape ?? 'square'} x={5} y={5} r={3.5} color={r.color} />
                        </svg>
                      ) : null}
                      <span className="lynn-chart-tip-label">{r.label}</span>
                      <span className="lynn-chart-tip-value">{r.value}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </>
          )}
        </div>
        {aside}
      </div>
      {legend && legend.length > 0 && !loading && !empty ? (
        <Legend items={legend} className="lynn-chart-legend" />
      ) : null}
      {!loading && !empty ? (
        <table className={showTable ? 'lynn-chart-table' : 'lynn-chart-table lynn-chart-sr'}>
          <caption>{table.caption}</caption>
          <thead>
            <tr>
              {table.head.map((h, i) => (
                <th key={i} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) =>
                  ci === 0 ? (
                    <th key={ci} scope="row">
                      {c}
                    </th>
                  ) : (
                    <td key={ci}>{c}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </figure>
  );
}

/** Y-axis ticks and horizontal gridlines. */
export function YAxis(props: {
  ticks: number[];
  scale: (v: number) => number;
  left: number;
  right: number;
  format: (n: number) => string;
}) {
  const { ticks, scale, left, right, format } = props;
  return (
    <g className="lynn-chart-axis" aria-hidden="true">
      {ticks.map((t) => (
        <g key={t}>
          <line className="lynn-chart-grid" x1={left} x2={right} y1={scale(t)} y2={scale(t)} />
          <text className="lynn-chart-tick" x={left - 8} y={scale(t)} textAnchor="end" dominantBaseline="middle">
            {format(t)}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Pick the label stride so category labels never collide. */
export function labelStride(_count: number, step: number, longest: number): number {
  const need = longest * 6.4 + 10;
  return Math.max(1, Math.ceil(need / Math.max(1, step)));
}
