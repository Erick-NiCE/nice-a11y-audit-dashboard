import type { CSSProperties, ReactNode } from 'react';
import type { ChartSeries } from '../BarChart/chartKit.js';
export interface LineCoreProps {
    categories: string[];
    series: ChartSeries[];
    label: string;
    title?: ReactNode;
    description?: ReactNode;
    height?: number;
    valueFormat?: (v: number) => string;
    legend?: boolean;
    showTable?: boolean;
    loading?: boolean;
    emptyText?: ReactNode;
    className?: string;
    style?: CSSProperties;
    area: boolean;
    stacked: boolean;
    /** Hatch area fills after the first series. */
    patterns: boolean;
    /** Draw a marker on every point. */
    markers: boolean;
    kind: string;
}
export declare function LineCore(props: LineCoreProps): import("react").JSX.Element;
