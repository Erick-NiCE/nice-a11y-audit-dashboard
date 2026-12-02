/** Lynn unification: shell group. Re-exports the shell and data components; wired once in src/index.ts. */
export { AppShell } from '../components/AppShell/AppShell.js';
export type { AppShellProps } from '../components/AppShell/AppShell.js';
export { TopNav } from '../components/TopNav/TopNav.js';
export type { TopNavProps, TopNavApp } from '../components/TopNav/TopNav.js';
export { Sidebar } from '../components/Sidebar/Sidebar.js';
export type { SidebarProps, SidebarItem, SidebarSection } from '../components/Sidebar/Sidebar.js';
export { PersonaTabs } from '../components/PersonaTabs/PersonaTabs.js';
export type { PersonaTabsProps, Persona } from '../components/PersonaTabs/PersonaTabs.js';
export { Breadcrumb } from '../components/Breadcrumb/Breadcrumb.js';
export type { BreadcrumbProps, Crumb } from '../components/Breadcrumb/Breadcrumb.js';
export { BreadcrumbBar } from '../components/BreadcrumbBar/BreadcrumbBar.js';
export type { BreadcrumbBarProps } from '../components/BreadcrumbBar/BreadcrumbBar.js';
export { KpiTile } from '../components/KpiTile/KpiTile.js';
export type {
  KpiTileProps,
  KpiStatus,
  KpiSentiment,
  KpiDirection,
} from '../components/KpiTile/KpiTile.js';
export { FilterBar } from '../components/FilterBar/FilterBar.js';
export type { FilterBarProps, FilterDef, FilterOption } from '../components/FilterBar/FilterBar.js';
export { Pagination } from '../components/Pagination/Pagination.js';
export type { PaginationProps } from '../components/Pagination/Pagination.js';
export { BarChart } from '../components/BarChart/BarChart.js';
export type { BarChartProps, BarChartLayout, BarChartOrientation } from '../components/BarChart/BarChart.js';
export type { ChartSeries } from '../components/BarChart/chartKit.js';
export { LineChart } from '../components/LineChart/LineChart.js';
export type { LineChartProps } from '../components/LineChart/LineChart.js';
export { AreaChart } from '../components/AreaChart/AreaChart.js';
export type { AreaChartProps } from '../components/AreaChart/AreaChart.js';
export { DonutChart } from '../components/DonutChart/DonutChart.js';
export type { DonutChartProps, DonutDatum } from '../components/DonutChart/DonutChart.js';
export { Sparkline } from '../components/Sparkline/Sparkline.js';
export type { SparklineProps } from '../components/Sparkline/Sparkline.js';
export { Heatmap } from '../components/Heatmap/Heatmap.js';
export type { HeatmapProps } from '../components/Heatmap/Heatmap.js';
export { Funnel } from '../components/Funnel/Funnel.js';
export type { FunnelProps, FunnelStage } from '../components/Funnel/Funnel.js';
/* DataTable is upgraded in place and stays exported by src/index.ts; its new
   types are listed here for the integrator to merge. */
export type { DataTableDensity } from '../components/DataTable/DataTable.js';
