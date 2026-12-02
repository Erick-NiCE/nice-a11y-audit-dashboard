/**
 * Playground entries for the shell group (shell, navigation and data
 * components). Same shape as GROUPS in registry.js; wired once there.
 *
 * Imports come from `../dist/index.js` for existing Lynn components and
 * `../dist/groups/shell.js` for this group, so the previews work before the
 * integrator re-exports the group. Helpers are local: importing `opts` /
 * `bool` from registry.js would be a circular import. Every entry uses
 * `Preview` (state lives in the demo); `el` still writes the snippet.
 */
import { createElement as h, useState } from 'react';
import {
  Badge,
  Button,
  IconChecklist,
  IconLayoutBoard,
  IconNotes,
  IconTarget,
  IconUsers,
} from '../dist/index.js';
import {
  AppShell,
  AreaChart,
  BarChart,
  Breadcrumb,
  BreadcrumbBar,
  DonutChart,
  FilterBar,
  Funnel,
  Heatmap,
  KpiTile,
  LineChart,
  Pagination,
  PersonaTabs,
  Sidebar,
  Sparkline,
  TopNav,
} from '../dist/groups/shell.js';
import { DataTable } from '../dist/index.js';

const titleize = (v) => String(v).replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
const opts = (...values) => values.map((value) => ({ value: String(value), label: titleize(value) }));
const bool = (label, prop, offLabel = 'Off', onLabel = 'On') => ({
  label,
  prop,
  type: 'boolean',
  options: [
    { value: 'off', label: offLabel },
    { value: 'on', label: onLabel },
  ],
});
const on = (v) => v === 'on';
const raw = (expr, value) => ({ __raw: true, expr, value });

const ACCENT_OPTS = ['blue', 'emerald', 'teal', 'coral', 'lynn', 'indigo'].map((a) => ({
  value: a,
  label: titleize(a),
}));

/* ---------- demo data ---------- */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SERIES = [
  { name: 'Voice', data: [420, 380, 450, 470, 510, 490, 530, 560, 540, 580, 610, 640] },
  { name: 'Chat', data: [220, 260, 300, 340, 360, 410, 430, 470, 520, 540, 590, 650] },
  { name: 'Email', data: [180, 170, 160, 175, 150, 140, 155, 130, 120, 125, 110, 100] },
];
const BAR_CATS = ['Billing', 'Returns', 'Account', 'Shipping', 'Technical', 'Other'];
const BAR_SERIES = [
  { name: 'This week', data: [320, 210, 180, 260, 140, 90] },
  { name: 'Last week', data: [290, 240, 150, 220, 170, 110] },
];
const DONUT = [
  { label: 'Voice', value: 4200 },
  { label: 'Chat', value: 3100 },
  { label: 'Email', value: 1400 },
  { label: 'Social', value: 600 },
];
const HEAT_ROWS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const HEAT_COLS = ['8a', '9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p'];
const HEAT = HEAT_ROWS.map((_, r) =>
  HEAT_COLS.map((_, c) => Math.round(15 + 70 * Math.abs(Math.sin((c + 1) / 3.2)) * (0.6 + 0.1 * ((r * 3 + c) % 5))))
);
const STAGES = [
  { label: 'Visits', value: 12400 },
  { label: 'Sign-ups', value: 4800 },
  { label: 'Activated', value: 2900 },
  { label: 'Paying', value: 910 },
];
const TREND = [12, 14, 13, 17, 16, 19, 22, 21, 25, 24, 28, 31];

const ROWS = [
  { id: 'a1', name: 'Billing queue', owner: 'Priya N.', calls: 1280, sla: 94, status: 'Healthy' },
  { id: 'a2', name: 'Returns', owner: 'Marcus T.', calls: 640, sla: 81, status: 'At risk' },
  { id: 'a3', name: 'Technical support', owner: 'Aiko S.', calls: 2210, sla: 88, status: 'Healthy' },
  { id: 'a4', name: 'Escalations', owner: 'Dana K.', calls: 190, sla: 62, status: 'Critical' },
  { id: 'a5', name: 'Onboarding', owner: 'Leo R.', calls: 455, sla: 97, status: 'Healthy' },
  { id: 'a6', name: 'Retention', owner: 'Sam O.', calls: 320, sla: 90, status: 'Healthy' },
  { id: 'a7', name: 'Fraud review', owner: 'Ivy L.', calls: 98, sla: 79, status: 'At risk' },
];
const COLS = [
  { key: 'name', label: 'Queue', sortable: true },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'calls', label: 'Calls', sortable: true, align: 'right' },
  { key: 'sla', label: 'SLA %', sortable: true, align: 'right' },
  { key: 'status', label: 'Status', sortable: true },
];

/* ---------- previews ---------- */

function AppShellPreview(state) {
  const [persona, setPersona] = useState('supervisor');
  const [page, setPage] = useState('overview');
  const item = (id, label, icon) => ({ id, label, icon: h(icon, { size: 16 }), active: page === id });
  const sections = [
    {
      id: 'main',
      items: [
        item('overview', 'Overview', IconLayoutBoard),
        item('queues', 'Queues', IconChecklist),
        {
          id: 'people',
          label: 'People',
          icon: h(IconUsers, { size: 16 }),
          defaultOpen: true,
          children: [
            { id: 'agents', label: 'Agents', active: page === 'agents' },
            { id: 'teams', label: 'Teams', active: page === 'teams' },
          ],
        },
        item('goals', 'Goals', IconTarget),
      ],
    },
  ];
  return h('div', { className: 'shell-demo-frame' },
    h(AppShell, {
      contained: true,
      defaultCollapsed: on(state.collapsed),
      drawerBreakpoint: on(state.drawer) ? 99999 : 820,
      topNav: h(TopNav, {
        productName: 'Designer',
        apps: [
          { id: 'designer', label: 'Designer', description: 'Build and audit' },
          { id: 'insights', label: 'Insights', description: 'Reports and trends' },
        ],
        currentApp: 'designer',
        versionSlot: h(Badge, { tone: 'lynn' }, 'v11.9'),
        onHelpClick: () => {},
        onNotificationsClick: () => {},
        notificationCount: 3,
        initials: 'EM',
        userName: 'Account menu',
      }),
      personaTabs: h(PersonaTabs, {
        personas: [
          { id: 'supervisor', label: 'Supervisor' },
          { id: 'analyst', label: 'Analyst' },
          { id: 'admin', label: 'Admin' },
        ],
        value: persona,
        onChange: setPersona,
      }),
      sidebar: h(Sidebar, {
        sections,
        savedItems: [{ id: 's1', label: 'Weekend backlog' }],
        onSelect: setPage,
      }),
      breadcrumb: h(BreadcrumbBar, {
        items: [{ label: 'Home', href: '#' }, { label: 'Queues', href: '#' }, { label: titleize(page) }],
        actions: h(Button, { variant: 'secondary' }, 'Ask'),
      }),
    },
      h('div', { className: 'shell-demo-grid' },
        h(KpiTile, { label: 'Average handle time', value: '6m 12s', delta: '-8.2%', sentiment: 'good', scope: 'All voice queues', period: 'Last 7 days', status: 'success' }),
        h(KpiTile, { label: 'Abandon rate', value: '4.1%', delta: '+0.6%', sentiment: 'bad', scope: 'All queues', period: 'Last 7 days', status: 'critical' }),
        h(KpiTile, { label: 'Calls handled', value: '4,980', delta: '+12%', sentiment: 'good', scope: 'All queues', period: 'Last 7 days', series: TREND })
      ))
  );
}

function PersonaTabsPreview(state) {
  const [v, setV] = useState('supervisor');
  return h(PersonaTabs, {
    personas: [
      { id: 'supervisor', label: 'Supervisor' },
      { id: 'analyst', label: 'Analyst' },
      { id: 'admin', label: 'Admin', disabled: on(state.disabled) },
    ],
    value: v,
    onChange: setV,
  });
}

function PaginationPreview(state) {
  const [page, setPage] = useState(4);
  const [size, setSize] = useState(10);
  return h(Pagination, {
    page,
    onPageChange: setPage,
    total: Number(state.total),
    pageSize: size,
    pageSizeOptions: on(state.sizes) ? [10, 25, 50] : undefined,
    onPageSizeChange: setSize,
  });
}

function FilterBarPreview(state) {
  const [vals, setVals] = useState({ channel: state.applied === 'on' ? 'voice' : null, status: null });
  const [q, setQ] = useState('');
  return h(FilterBar, {
    filters: [
      { id: 'channel', label: 'Channel', value: vals.channel, options: [{ value: 'voice', label: 'Voice' }, { value: 'chat', label: 'Chat' }, { value: 'email', label: 'Email' }] },
      { id: 'status', label: 'Status', value: vals.status, options: [{ value: 'open', label: 'Open' }, { value: 'closed', label: 'Closed' }] },
    ],
    onFilterChange: (id, v) => setVals((p) => ({ ...p, [id]: v })),
    search: q,
    onSearchChange: setQ,
    searchPlaceholder: 'Search queues',
    resultCount: 42 - Object.values(vals).filter(Boolean).length * 11,
  });
}

function DataTablePreview(state) {
  const [sel, setSel] = useState([]);
  return h(DataTable, {
    columns: COLS,
    rows: on(state.empty) ? [] : ROWS,
    rowKey: (r) => r.id,
    ariaLabel: 'Queue health',
    defaultSort: { key: 'sla', direction: 'asc' },
    density: state.density,
    stickyHeader: on(state.sticky),
    maxHeight: on(state.sticky) ? 220 : undefined,
    selectable: on(state.selectable),
    selectedKeys: on(state.selectable) ? sel : undefined,
    onSelectionChange: setSel,
    rowLabel: (r) => `Select ${r.name}`,
    columnMenu: on(state.menu),
    title: on(state.toolbar) ? 'Queue health' : undefined,
    toolbar: on(state.toolbar) ? h(Button, { variant: 'secondary' }, 'Export') : undefined,
    bulkActions: h(Button, { variant: 'secondary' }, 'Reassign'),
    loading: on(state.loading),
    emptyText: 'No queues match',
  });
}

function BreadcrumbPreview(state) {
  const items = [
    { label: 'Home', href: '#' },
    { label: 'Workspaces', href: '#' },
    { label: 'Contact center', href: '#' },
    { label: 'Queues', href: '#' },
    { label: 'Billing' },
  ];
  return h(Breadcrumb, { items: on(state.long) ? items : items.slice(0, 3), maxItems: 4 });
}

/* ---------- entries ---------- */

const chartEl = (tag, extra) => ({ t: tag, p: extra });

export const GROUPS_SHELL = [
  {
    id: 'shell',
    label: 'Shell and navigation',
    entries: [
      {
        id: 'app-shell',
        name: 'AppShell',
        description: 'The application frame: header, persona tabs, rail, breadcrumb bar and content. The rail becomes a drawer at phone width.',
        usage: 'compose `TopNav`, `Sidebar`, optionally `PersonaTabs` and `BreadcrumbBar`; mount one per page and let the content panel scroll.',
        dont: 'nest shells, or wire your own hamburger: `TopNav` shows one inside the shell when the rail is a drawer.',
        groups: [bool('Rail', 'collapsed', 'Expanded', 'Collapsed'), bool('Drawer', 'drawer', 'Auto', 'Force drawer')],
        defaults: { collapsed: 'off', drawer: 'off' },
        block: true,
        stacked: true,
        Preview: AppShellPreview,
        hook: "const sections = [{ id: 'main', items: [{ id: 'overview', label: 'Overview', icon: <IconLayoutBoard size={16} />, active: true }] }];",
        imports: ['TopNav', 'Sidebar', 'PersonaTabs', 'BreadcrumbBar'],
        el: (s) => ({
          t: 'AppShell',
          p: {
            topNav: raw('<TopNav productName="Designer" notificationCount={3} onNotificationsClick={...} initials="EM" />', null),
            sidebar: raw('<Sidebar sections={sections} />', null),
            defaultCollapsed: on(s.collapsed) ? true : undefined,
          },
          c: 'Page content',
        }),
      },
      {
        id: 'top-nav',
        name: 'TopNav',
        description: 'Header with app switcher, version slot, help, notifications with a count, and a user slot.',
        usage: 'place it as `AppShell`’s `topNav`; hand the user menu to `userSlot`; put the version control in `versionSlot`.',
        dont: 'put page-level actions here, or render a second `TopNav` on a page.',
        groups: [
          { label: 'Notifications', prop: 'count', options: opts(0, 3, 128) },
          bool('App switcher', 'apps', 'Hidden', 'Shown'),
        ],
        defaults: { count: '3', apps: 'on' },
        block: true,
        Preview: (s) =>
          h('div', { className: 'shell-demo-bar' },
            h(TopNav, {
              productName: 'Designer',
              apps: on(s.apps) ? [{ id: 'designer', label: 'Designer', description: 'Build and audit' }, { id: 'insights', label: 'Insights', description: 'Reports' }] : undefined,
              currentApp: 'designer',
              versionSlot: h(Badge, { tone: 'lynn' }, 'v11.9'),
              onHelpClick: () => {},
              onNotificationsClick: () => {},
              notificationCount: Number(s.count),
              initials: 'EM',
              userName: 'Account menu',
            })),
        el: (s) => ({
          t: 'TopNav',
          p: {
            productName: 'Designer',
            notificationCount: Number(s.count),
            onNotificationsClick: raw('open', () => {}),
            initials: 'EM',
          },
        }),
      },
      {
        id: 'sidebar',
        name: 'Sidebar',
        description: 'Sections, collapsible subtrees, saved items, and a collapse-to-icons toggle.',
        usage: 'give every item an `icon` so the collapsed rail stays legible; link items take `href`, button items use `onSelect`.',
        dont: 'nest deeper than two levels, or rely on `badge` for anything essential: it is hidden when collapsed.',
        groups: [bool('Rail', 'collapsed', 'Expanded', 'Collapsed')],
        defaults: { collapsed: 'off' },
        block: true,
        Preview: (s) => {
          const [page, setPage] = useState('overview');
          return h('div', { className: 'shell-demo-rail' },
            h(Sidebar, {
              collapsed: on(s.collapsed),
              collapsible: false,
              sections: [{
                id: 'm',
                items: [
                  { id: 'overview', label: 'Overview', icon: h(IconLayoutBoard, { size: 16 }), active: page === 'overview' },
                  { id: 'queues', label: 'Queues', icon: h(IconChecklist, { size: 16 }), badge: h(Badge, { tone: 'blue' }, '12'), active: page === 'queues' },
                  { id: 'people', label: 'People', icon: h(IconUsers, { size: 16 }), defaultOpen: true, children: [{ id: 'agents', label: 'Agents', active: page === 'agents' }, { id: 'teams', label: 'Teams', active: page === 'teams' }] },
                  { id: 'notes', label: 'Notes', icon: h(IconNotes, { size: 16 }), active: page === 'notes' },
                ],
              }],
              savedItems: [{ id: 'backlog', label: 'Weekend backlog' }],
              onSelect: setPage,
            }));
        },
        hook: "const sections = [{ id: 'm', items: [{ id: 'overview', label: 'Overview', icon: <IconLayoutBoard size={16} />, active: true }] }];",
        el: (s) => ({ t: 'Sidebar', p: { sections: raw('sections', []), onSelect: raw('go', () => {}), collapsed: on(s.collapsed) ? true : undefined } }),
      },
      {
        id: 'persona-tabs',
        name: 'PersonaTabs',
        description: 'Role tabs under the header that switch the whole view.',
        usage: 'keep it to about five personas and point `panelId` at the region it drives.',
        dont: 'use it for in-page sections (that is `Tabs`), or pass a `value` that matches no persona.',
        groups: [bool('Admin tab', 'disabled', 'Enabled', 'Disabled')],
        defaults: { disabled: 'off' },
        block: true,
        Preview: PersonaTabsPreview,
        el: () => ({ t: 'PersonaTabs', p: { personas: raw('personas', []), value: raw('persona', ''), onChange: raw('setPersona', () => {}) } }),
      },
      {
        id: 'breadcrumb',
        name: 'Breadcrumb',
        description: 'The trail to the current page; long trails collapse their middle behind a button.',
        usage: 'pass the whole trail root first and leave the last crumb without an `href`.',
        dont: 'use it as the page title, or as the only way to move around.',
        groups: [bool('Trail', 'long', 'Short', 'Long (collapses)')],
        defaults: { long: 'on' },
        block: true,
        Preview: BreadcrumbPreview,
        el: () => ({ t: 'Breadcrumb', p: { items: raw('items', []) } }),
      },
      {
        id: 'breadcrumb-bar',
        name: 'BreadcrumbBar',
        description: 'Breadcrumb on the left, page-level actions on the right.',
        usage: 'place it as `AppShell`’s `breadcrumb`; the Ask button goes in `actions`.',
        dont: 'use it as a page title or crowd it with more than two actions.',
        groups: [bool('Actions', 'actions', 'None', 'Ask button')],
        defaults: { actions: 'on' },
        block: true,
        Preview: (s) =>
          h(BreadcrumbBar, {
            items: [{ label: 'Home', href: '#' }, { label: 'Queues', href: '#' }, { label: 'Billing' }],
            actions: on(s.actions) ? h(Button, { variant: 'secondary' }, 'Ask') : undefined,
          }),
        el: () => ({ t: 'BreadcrumbBar', p: { items: raw('items', []) } }),
      },
      {
        id: 'pagination',
        name: 'Pagination',
        description: 'Previous and next, numbered pages with ellipses, a live summary and an optional page-size picker.',
        usage: 'keep `page` in state and slice your data by the same `page` and `pageSize`.',
        dont: 'use it for infinite lists, or leave `page` outside 1 to the page count.',
        groups: [{ label: 'Total items', prop: 'total', options: opts(30, 134, 5000) }, bool('Page size', 'sizes', 'Fixed', 'Picker')],
        defaults: { total: '134', sizes: 'on' },
        block: true,
        Preview: PaginationPreview,
        hook: 'const [page, setPage] = useState(1);',
        reactImports: ['useState'],
        el: (s) => ({ t: 'Pagination', p: { page: raw('page', 1), onPageChange: raw('setPage', () => {}), total: Number(s.total), pageSize: 10 } }),
      },
    ],
  },
  {
    id: 'data',
    label: 'Data and charts',
    entries: [
      {
        id: 'kpi-tile',
        name: 'KpiTile',
        description: 'Value, delta, scope, period and a status tint; also covers Lyra’s Stat.',
        usage: 'always give a `scope` and `period`, set `sentiment` from the business meaning of the change, and lay tiles out in a grid.',
        dont: 'use the status tint alone to say good or bad, or put two headline numbers in one tile.',
        groups: [
          { label: 'Status', prop: 'status', options: opts('neutral', 'success', 'warning', 'critical') },
          { label: 'Sentiment', prop: 'sentiment', options: opts('good', 'bad', 'neutral') },
          bool('Trend', 'series', 'None', 'Sparkline'),
          bool('State', 'loading', 'Loaded', 'Loading'),
        ],
        defaults: { status: 'success', sentiment: 'good', series: 'on', loading: 'off' },
        Preview: (s) =>
          h('div', { style: { width: 300 } },
            h(KpiTile, {
              label: 'Average handle time',
              value: '6m 12s',
              delta: '-8.2%',
              sentiment: s.sentiment,
              scope: 'All voice queues',
              period: 'Last 7 days',
              status: s.status,
              series: on(s.series) ? TREND : undefined,
              loading: on(s.loading),
              onEdit: () => {},
            })),
        el: (s) => ({ t: 'KpiTile', p: { label: 'Average handle time', value: '6m 12s', delta: '-8.2%', sentiment: s.sentiment, scope: 'All voice queues', period: 'Last 7 days', status: s.status } }),
      },
      {
        id: 'filter-bar',
        name: 'FilterBar',
        description: 'Filter dropdowns and search, with removable chips, clear all and a live result count.',
        usage: 'keep selected values in state and let the same state filter the data under the bar.',
        dont: 'hold more than five or six filters in the row, or ignore `value` after `onFilterChange`: the bar is controlled.',
        groups: [bool('Starts with a filter', 'applied', 'No', 'Yes')],
        defaults: { applied: 'on' },
        block: true,
        Preview: FilterBarPreview,
        el: () => ({ t: 'FilterBar', p: { filters: raw('filters', []), onFilterChange: raw('setFilter', () => {}), resultCount: 42 } }),
      },
      {
        id: 'data-table-grid',
        name: 'DataTable (grid)',
        description: 'The upgraded DataTable: sorting, column menu, row selection, toolbar, sticky header, density, loading and empty. Lyra’s Grid.',
        usage: 'turn on `selectable` only when there is a bulk action, pair `stickyHeader` with `maxHeight`, and give `rowKey` a stable id.',
        dont: 'drive selection by row index: selection is stored by `rowKey`, so an unstable key loses it on re-sort.',
        groups: [
          { label: 'Density', prop: 'density', options: opts('compact', 'comfortable', 'spacious') },
          bool('Selection', 'selectable', 'Off', 'On'),
          bool('Column menu', 'menu', 'Off', 'On'),
          bool('Toolbar', 'toolbar', 'Off', 'On'),
          bool('Sticky header', 'sticky', 'Off', 'On'),
          bool('State', 'loading', 'Loaded', 'Loading'),
          bool('Rows', 'empty', 'Seven rows', 'Empty'),
        ],
        defaults: { density: 'comfortable', selectable: 'on', menu: 'on', toolbar: 'on', sticky: 'off', loading: 'off', empty: 'off' },
        block: true,
        stacked: true,
        Preview: DataTablePreview,
        hook: "const columns = [{ key: 'name', label: 'Queue', sortable: true }, { key: 'calls', label: 'Calls', sortable: true, align: 'right' }];\nconst rows = [{ id: 'a1', name: 'Billing queue', calls: 1280 }];",
        el: (s) => ({ t: 'DataTable', p: { columns: raw('columns', []), rows: raw('rows', []), rowKey: raw('(r) => r.id', null), ariaLabel: 'Queue health', density: s.density, selectable: on(s.selectable) ? true : undefined, columnMenu: on(s.menu) ? true : undefined, stickyHeader: on(s.sticky) ? true : undefined, maxHeight: on(s.sticky) ? 220 : undefined } }),
      },
      {
        id: 'bar-chart',
        name: 'BarChart',
        description: 'Grouped or stacked bars, vertical or horizontal, with tooltip, legend and a hidden data table.',
        usage: 'keep to five series or fewer; use `orientation="horizontal"` for long category names; set `valueFormat` for units.',
        dont: 'stack series that are not parts of one whole, or start the axis above zero.',
        groups: [
          { label: 'Layout', prop: 'layout', options: opts('grouped', 'stacked') },
          { label: 'Orientation', prop: 'orientation', options: opts('vertical', 'horizontal') },
          bool('Values', 'values', 'Hidden', 'Shown'),
          bool('Data table', 'table', 'Hidden', 'Visible'),
          { label: 'State', prop: 'state', options: opts('data', 'loading', 'empty') },
        ],
        defaults: { layout: 'grouped', orientation: 'vertical', values: 'off', table: 'off', state: 'data' },
        block: true,
        stacked: true,
        Preview: (s) =>
          h(BarChart, { categories: s.state === 'empty' ? [] : BAR_CATS, series: BAR_SERIES, label: 'Contacts by reason', title: 'Contacts by reason', description: 'This week vs last week', layout: s.layout, orientation: s.orientation, showValues: on(s.values), showTable: on(s.table), loading: s.state === 'loading', emptyText: 'No contacts yet', valueFormat: (n) => n.toLocaleString() }),
        el: (s) => chartEl('BarChart', { categories: raw('categories', []), series: raw('series', []), label: 'Contacts by reason', layout: s.layout, orientation: s.orientation }),
      },
      {
        id: 'line-chart',
        name: 'LineChart',
        description: 'Trends over an ordered axis; each series differs by color, dash and marker.',
        usage: 'up to five series; pass `valueFormat` for units; use `AreaChart` when volume matters.',
        dont: 'plot unordered categories (use `BarChart`), or use 0 for a gap: pass `null`.',
        groups: [bool('Markers', 'markers', 'Off', 'On'), { label: 'Series', prop: 'n', options: opts(1, 2, 3) }, { label: 'State', prop: 'state', options: opts('data', 'loading', 'empty') }],
        defaults: { markers: 'on', n: '3', state: 'data' },
        block: true,
        stacked: true,
        Preview: (s) =>
          h(LineChart, { categories: s.state === 'empty' ? [] : MONTHS, series: SERIES.slice(0, Number(s.n)), label: 'Contacts by channel', title: 'Contacts by channel', description: 'Monthly volume', markers: on(s.markers), loading: s.state === 'loading', emptyText: 'No data for this range' }),
        el: (s) => chartEl('LineChart', { categories: raw('months', []), series: raw('series', []), label: 'Contacts by channel', markers: on(s.markers) ? undefined : false }),
      },
      {
        id: 'area-chart',
        name: 'AreaChart',
        description: 'A line chart with the volume filled; stack it when the series add up to a total.',
        usage: 'use `stacked` when the series are parts of one total; keep overlaid series to three or fewer.',
        dont: 'overlay many unstacked series (fills hide each other), or use stacked when readers need exact per-series values.',
        groups: [bool('Stacked', 'stacked', 'Overlaid', 'Stacked'), { label: 'State', prop: 'state', options: opts('data', 'loading', 'empty') }],
        defaults: { stacked: 'on', state: 'data' },
        block: true,
        stacked: true,
        Preview: (s) =>
          h(AreaChart, { categories: s.state === 'empty' ? [] : MONTHS, series: SERIES, label: 'Contacts by channel, area', title: 'Total contacts', description: 'Stacked by channel', stacked: on(s.stacked), loading: s.state === 'loading' }),
        el: (s) => chartEl('AreaChart', { categories: raw('months', []), series: raw('series', []), label: 'Contacts', stacked: on(s.stacked) ? true : undefined }),
      },
      {
        id: 'donut-chart',
        name: 'DonutChart',
        description: 'Parts of a whole, hatched per slice, with the share in the legend.',
        usage: 'five slices or fewer; put the headline number in `centerValue`.',
        dont: 'compare categories with it (use `BarChart`), or pass dozens of tiny slices.',
        groups: [bool('Hatching', 'patterns', 'Off', 'On'), { label: 'State', prop: 'state', options: opts('data', 'loading', 'empty') }],
        defaults: { patterns: 'on', state: 'data' },
        block: true,
        Preview: (s) =>
          h(DonutChart, { data: s.state === 'empty' ? [] : DONUT, label: 'Contacts by channel share', title: 'Channel mix', patterns: on(s.patterns), loading: s.state === 'loading', centerLabel: 'Contacts' }),
        el: () => chartEl('DonutChart', { data: raw('data', []), label: 'Channel mix', centerLabel: 'Contacts' }),
      },
      {
        id: 'sparkline',
        name: 'Sparkline',
        description: 'A tiny axis-less trend for tiles and table cells.',
        usage: 'put it beside the number it explains and set `label` to say what it plots.',
        dont: 'use it as the only place a trend appears, or expect hover detail: use `LineChart` for that.',
        groups: [{ label: 'Tone', prop: 'tone', options: ACCENT_OPTS }, bool('Fill', 'area', 'Line', 'Area'), bool('Last point', 'last', 'Hidden', 'Shown')],
        defaults: { tone: 'blue', area: 'on', last: 'on' },
        Preview: (s) =>
          h(Sparkline, { data: TREND, tone: s.tone, area: on(s.area), showLast: on(s.last), width: 160, height: 44, label: 'Handle time, last 12 days' }),
        el: (s) => ({ t: 'Sparkline', p: { data: raw('data', []), tone: s.tone, area: on(s.area) ? true : undefined, label: 'Handle time, last 12 days' } }),
      },
      {
        id: 'heatmap',
        name: 'Heatmap',
        description: 'A grid of cells whose intensity encodes a value; values printed in the cells.',
        usage: 'two categorical axes and one measure; keep one `tone` per screen.',
        dont: 'use a diverging or multi-hue scale, or rely on the ramp to read exact values.',
        groups: [{ label: 'Tone', prop: 'tone', options: ACCENT_OPTS }, bool('Values', 'values', 'Hidden', 'Shown'), { label: 'State', prop: 'state', options: opts('data', 'loading', 'empty') }],
        defaults: { tone: 'blue', values: 'on', state: 'data' },
        block: true,
        stacked: true,
        Preview: (s) =>
          h(Heatmap, { rows: s.state === 'empty' ? [] : HEAT_ROWS, columns: HEAT_COLS, values: HEAT, label: 'Calls by hour and weekday', title: 'Busiest hours', tone: s.tone, showValues: on(s.values), loading: s.state === 'loading' }),
        el: (s) => chartEl('Heatmap', { rows: raw('rows', []), columns: raw('columns', []), values: raw('values', []), label: 'Calls by hour', tone: s.tone }),
      },
      {
        id: 'funnel',
        name: 'Funnel',
        description: 'Ordered stages narrowing by how many made it through, with step conversion.',
        usage: 'order stages widest first; each should be a subset of the one before.',
        dont: 'use it for stages that are not subsets of each other, or pass a stage larger than the previous one.',
        groups: [{ label: 'Tone', prop: 'tone', options: ACCENT_OPTS }, { label: 'State', prop: 'state', options: opts('data', 'loading', 'empty') }],
        defaults: { tone: 'blue', state: 'data' },
        block: true,
        stacked: true,
        Preview: (s) =>
          h(Funnel, { stages: s.state === 'empty' ? [] : STAGES, label: 'Sign-up funnel', title: 'Sign-up funnel', tone: s.tone, loading: s.state === 'loading' }),
        el: (s) => chartEl('Funnel', { stages: raw('stages', []), label: 'Sign-up funnel', tone: s.tone }),
      },
    ],
  },
];

/* Demo-only layout rules for the shell previews, injected once. */
if (typeof document !== 'undefined' && !document.getElementById('shell-demo-style')) {
  const style = document.createElement('style');
  style.id = 'shell-demo-style';
  style.textContent = `
    .shell-demo-frame { position: relative; height: 480px; width: 100%; border: 1px solid var(--lynn-color-border); border-radius: var(--lynn-radius-md); overflow: hidden; }
    .shell-demo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    .shell-demo-bar { width: 100%; border: 1px solid var(--lynn-color-border); border-radius: var(--lynn-radius-md); background: var(--lynn-color-surface); }
    .shell-demo-rail { height: 420px; width: fit-content; min-width: 64px; border: 1px solid var(--lynn-color-border); border-radius: var(--lynn-radius-md); background: var(--lynn-color-surface); overflow: hidden; }
    .shell-demo-rail .lynn-sidebar { width: 248px; }
    .shell-demo-rail .lynn-sidebar-collapsed { width: 64px; }
  `;
  document.head.appendChild(style);
}
