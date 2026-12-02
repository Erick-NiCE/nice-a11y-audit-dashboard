import type { CSSProperties, ReactNode } from 'react';
import type { LegendItem } from '../Legend/Legend.js';
/** Series colors, in order. Chosen to stay apart under the common color
 *  vision deficiencies (blue / coral / emerald / violet / teal) and redefined
 *  per theme by tokens, so they hold contrast in `light` too. */
export declare const SERIES_COLORS: string[];
/** Line dash per series index (empty = solid). */
export declare const SERIES_DASHES: string[];
export type MarkerShape = 'circle' | 'square' | 'triangle' | 'diamond' | 'cross';
export declare const MARKERS: MarkerShape[];
export declare function seriesColor(i: number, override?: string): string;
export interface ChartSeries {
    /** Stable id. Defaults to the series name. */
    id?: string;
    name: string;
    /** One value per category. `null` leaves a gap. */
    data: (number | null)[];
    /** Any CSS color. Defaults to the Lynn palette in order. */
    color?: string;
}
export declare const formatCompact: (n: number) => string;
export declare const formatFull: (n: number) => string;
/** Round a value range to tidy tick values. */
export declare function niceScale(min: number, max: number, count?: number): {
    min: number;
    max: number;
    ticks: number[];
};
/** Width of an element, tracked with a ResizeObserver. */
export declare function useMeasuredWidth<T extends HTMLElement>(initial?: number): readonly [import("react").RefObject<T>, number];
/** A marker glyph centered on (x, y). */
export declare function Marker(props: {
    shape: MarkerShape;
    x: number;
    y: number;
    r?: number;
    color: string;
}): import("react").JSX.Element;
/** Hatching overlays, so adjacent series differ by texture as well as hue. */
export declare function PatternDefs({ id }: {
    id: string;
}): import("react").JSX.Element;
/** `url(#...)` of the hatch for series `i`, or undefined for the plain first one. */
export declare function patternFill(id: string, i: number): string | undefined;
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
export declare function ChartFrame(props: ChartFrameProps): import("react").JSX.Element;
/** Y-axis ticks and horizontal gridlines. */
export declare function YAxis(props: {
    ticks: number[];
    scale: (v: number) => number;
    left: number;
    right: number;
    format: (n: number) => string;
}): import("react").JSX.Element;
/** Pick the label stride so category labels never collide. */
export declare function labelStride(_count: number, step: number, longest: number): number;
