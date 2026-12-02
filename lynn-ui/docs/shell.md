# Shell group (S5): shell, navigation, data and charts

One line per component for the integrator's library tables. Everything here is Lynn-designed from the named source and not yet validated against product designs unless noted.

| Component | What it is for | Covers |
| --- | --- | --- |
| AppShell | App frame: header, persona tabs, rail, breadcrumb bar, scrolling `main`. Rail collapses to icons, becomes a modal drawer at phone width. | Agentic `AppShell`, Lyra app-shell pattern |
| TopNav | Header: menu button (drawer), mark and name, app switcher, version slot, help, notifications with count, user slot. | Agentic `TopNav` |
| Sidebar | Left rail: sections, collapsible subtrees, saved and shared items, collapse to icons. | Agentic `Sidebar` |
| PersonaTabs | Role tabs under the header (tablist, roving keys). | Agentic `PersonaTabs` |
| Breadcrumb | Trail to the current page; long trails collapse behind a button. | Lyra Breadcrumb |
| BreadcrumbBar | Breadcrumb plus an `actions` slot (the Ask button). | Agentic `BreadcrumbBar` |
| KpiTile | Value, delta with arrow and spoken sentiment, scope, period, status tint plus status chip, optional sparkline, loading. | Agentic `KpiTile`, Lyra Stat |
| FilterBar | Dropdown filters and search, removable chips, clear all, live result count. | Agentic `FilterBar`, Lyra filters |
| Pagination | Prev, next, numbered pages with ellipses, live summary, page-size picker. | Lyra Pagination |
| BarChart | Grouped or stacked, vertical or horizontal SVG bars. | Lyra chart-theme |
| LineChart | Multi-series trend; color, dash and marker per series. | Lyra chart-theme |
| AreaChart | Line chart with filled (optionally stacked) volume. | Lyra chart-theme |
| DonutChart | Parts of a whole with center value, hatching, shares in legend. | Lyra chart-theme |
| Sparkline | Axis-less inline trend with text summary. | Lyra chart-theme |
| Heatmap | Cell grid, intensity from one accent, values printed, 2D keyboard grid. | Lyra chart-theme |
| Funnel | Ordered stages with value, share of first, step conversion. | Lyra chart-theme |
| DataTable (upgraded in place) | Adds density, sticky header with `maxHeight`, row selection with select-all, column menu and Columns picker, toolbar with bulk actions, loading skeleton, controlled `sort`. Existing props unchanged. | Lyra Grid |

## Notes for the integrator

- `src/groups/shell.ts` exports the new components and their types, plus the `DataTableDensity` type (DataTable itself stays exported by `src/index.ts`). Type names `Crumb`, `Persona`, `FilterOption`, `FilterDef`, `SidebarItem`, `SidebarSection` are new at package level: check for collisions with the other groups when merging.
- Internal, not exported: `AppShell/shellIcons.tsx`, `AppShell/shellContext.ts`, `BarChart/chartKit.tsx` (+ `chartKit.css`, imported first by `styles/groups/shell.css`), `LineChart/LineCore.tsx`, `DataTable/FloatingMenu.tsx`.
- Charts and `Sparkline` are pure SVG with no new dependency. Series colors are Lynn accents in the order blue, coral, emerald, lynn, teal.
- `registry.shell.js` imports from `../dist/index.js` and `../dist/groups/shell.js`; it injects one small `<style>` for the demo frames.
