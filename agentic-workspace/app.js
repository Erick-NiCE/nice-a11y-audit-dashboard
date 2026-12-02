/* agentic-workspace.html: the same four demo screens rendered by Agentic or by
   Lynn, from one data module. Page chrome is lynn-ui either way. */
import { createElement as h, Fragment, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import * as L from '../lynn-ui/dist/index.js?v=3';
import * as A from '../agentic-ui/dist/index.js';
import { PERSONAS, NAV, SAVED, SHARED, SCREENS, SCOPES, HOME, ASK, OPPS, ANALYZE } from './data.js';

const PAGE = 'agentic-workspace.html';
const TEAMS_HREF = 'https://teams.microsoft.com/l/chat/0/0?users=erick.mathews@nice.com';
const RAIL_KEY = 'nice-doc-rail-collapsed';
const LS = { system: 'nice-aw-system', agTheme: 'nice-aw-agentic-theme', lynnTheme: 'nice-aw-lynn-theme' };

const div = (p, ...k) => h('div', p, ...k);
const store = {
  get(k, ok, fb) { try { const v = localStorage.getItem(k); return ok.includes(v) ? v : fb; } catch (e) { return fb; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* no persistence */ } },
};
const noop = () => {};

function useReduced() {
  const [r, setR] = useState(() => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)');
    const f = () => setR(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return r;
}


/* Lynn's Tabs select on arrow keys but leave focus on the old option; follow the selection. */
function followFocus(label, set) {
  return (v) => {
    const grp = document.querySelector('[aria-label="' + label + '"]');
    const had = grp && grp.contains(document.activeElement);
    set(v);
    if (had) setTimeout(() => { const on = grp.querySelector('[aria-checked="true"], [aria-selected="true"]'); if (on) on.focus(); }, 0);
  };
}

/* ------------------------------------------------------------------ */
/* Ask simulation (shared by both systems)                            */
/* ------------------------------------------------------------------ */
const ANSWER = ASK.answer.replace(/\s*\[\[[^\]]*\]\]/, '');
const FULL = { phase: 'done', rlen: ASK.reasoning.length, alen: ANSWER.length, q: ASK.question };

function useAskSim(reduced) {
  const [s, setS] = useState(FULL);
  const timer = useRef(null);
  const clear = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };
  useEffect(() => clear, []);
  const start = (q) => {
    clear();
    const question = (q || '').trim() || ASK.question;
    if (reduced) { setS({ ...FULL, q: question }); return; }
    setS({ phase: 'reasoning', rlen: 0, alen: 0, q: question });
    timer.current = setInterval(() => setS((p) => {
      if (p.phase === 'reasoning') { const r = p.rlen + 6; return r >= ASK.reasoning.length ? { ...p, rlen: ASK.reasoning.length, phase: 'answering' } : { ...p, rlen: r }; }
      if (p.phase === 'answering') { const a = p.alen + 5; if (a >= ANSWER.length) { clear(); return { ...p, alen: ANSWER.length, phase: 'done' }; } return { ...p, alen: a }; }
      return p;
    }), 35);
  };
  const stop = () => { clear(); setS((p) => (p.phase === 'done' ? p : { ...p, phase: 'stopped' })); };
  return { s, start, stop };
}

/* ------------------------------------------------------------------ */
/* kits: the only place the two systems differ                         */
/* ------------------------------------------------------------------ */
const AG_ICON = { home: 'home', bulb: 'sparkle', chart: 'chart', chat: 'chat', file: 'file' };
const LY_ICON = { home: L.IconLayoutBoard, bulb: L.IconBulb, chart: L.IconRulerMeasure, chat: L.IconMessageCircle, file: L.IconNotes };

const activeIds = (screen) => (screen === 'analyze' ? ['overview', 'analyze'] : [screen]);
function mapSections(sections, screen, icon) {
  const on = activeIds(screen);
  const mapItem = (it) => ({
    id: it.id, label: it.label, icon: it.icon ? icon(it.icon) : undefined,
    active: !it.children && on.includes(it.id),
    defaultOpen: !!it.children, children: it.children ? it.children.map(mapItem) : undefined,
  });
  return sections.map((s) => ({ id: s.id, items: s.items.map(mapItem) }));
}
const mapFlat = (items, icon) => items.map((it) => ({ id: it.id, label: it.label, icon: icon(it.icon) }));
const toScreen = (id) => (id === 'overview' || id === 'analyze' ? 'analyze' : SCREENS.some((s) => s.id === id) ? id : null);

const agenticKit = {
  name: 'agentic',
  Shell: ({ screen, persona, setPersona, go, children }) => h(A.AppShell, {
    topNav: h(A.TopNav, { productName: 'Agentic Workspace', release: 'December 2026', notificationCount: 3, initials: 'EM', userName: 'Erick M' }),
    personaTabs: h(A.PersonaTabs, { personas: PERSONAS, value: persona, onChange: setPersona }),
    sidebar: h(A.Sidebar, {
      sections: mapSections(NAV[persona], screen, (k) => AG_ICON[k]),
      savedArtifacts: mapFlat(SAVED, (k) => AG_ICON[k]), sharedWithMe: mapFlat(SHARED, (k) => AG_ICON[k]),
      onSelect: (id) => { const s = toScreen(id); if (s) go(s); },
    }),
    breadcrumb: h(A.BreadcrumbBar, { items: crumbs(screen), onAsk: () => go('ask'), askLabel: 'Ask' }),
  }, children),
  Kpi: (k) => h(A.KpiTile, { key: k.id, label: k.label, value: k.value, delta: k.delta, deltaTone: k.tone, scope: k.scope, period: k.period, status: k.status }),
  Filters: ({ defs, idx, cycle }) => h(A.FilterBar, { filters: defs.map((d) => ({ id: d.id, label: d.label, value: d.options[idx[d.id] || 0] })), onFilterClick: cycle, onAddFilter: noop }),
  Tabs: ({ tabs, value, onChange, label }) => h(A.PageTabs, { ariaLabel: label, value, onChange, tabs }),
  Segmented: ({ options, value, onChange, label }) => h(A.SegmentedToggle, { ariaLabel: label, value, onChange, options: options.map(([v, l]) => ({ value: v, label: l })) }),
  Item: (i, n, on) => h(A.Reveal, { key: i.id, index: n }, h(A.AttentionItem, { category: i.cat, actionLabel: i.action, onAction: on }, i.text)),
  Chart: ({ chart }) => h(AgChart, { chart }),
  extras: false,
};

const lynnKit = {
  name: 'lynn',
  Shell: ({ screen, persona, setPersona, go, children }) => h(L.AppShell, {
    contained: true,
    topNav: h(L.TopNav, {
      productName: 'Agentic Workspace', notificationCount: 3, initials: 'EM', userName: 'Erick M', onHelpClick: noop, onNotificationsClick: noop,
      versionSlot: h(L.PulseDot, { tone: 'emerald', size: 8, label: 'Agent live' }),
    }),
    personaTabs: h(L.PersonaTabs, { personas: PERSONAS, value: persona, onChange: setPersona, ariaLabel: 'Persona' }),
    sidebar: h(L.Sidebar, {
      sections: mapSections(NAV[persona], screen, (k) => h(LY_ICON[k], { size: 16 })),
      savedItems: mapFlat(SAVED, (k) => h(LY_ICON[k], { size: 16 })), sharedItems: mapFlat(SHARED, (k) => h(LY_ICON[k], { size: 16 })),
      savedLabel: 'Saved artifacts', sharedLabel: 'Shared with me',
      onSelect: (id) => { const s = toScreen(id); if (s) go(s); },
    }),
    breadcrumb: h(L.BreadcrumbBar, { items: crumbs(screen), actions: h(L.Button, { variant: 'secondary', onClick: () => go('ask'), style: { padding: '6px 16px', fontSize: 13 } }, 'Ask') }),
  }, children),
  Kpi: (k) => h(L.KpiTile, { key: k.id, label: k.label, value: k.value, delta: k.delta, direction: k.dir, sentiment: k.tone, scope: k.scope, period: k.period, status: k.status, series: k.series }),
  Filters: ({ defs, idx, cycle }) => h(L.FilterBar, {
    filters: defs.map((d) => ({ id: d.id, label: d.label, options: d.options.map((o, i) => ({ value: String(i), label: o })), value: String(idx[d.id] || 0) })),
    onFilterChange: (id, v) => cycle(id, v == null ? 0 : Number(v)),
  }),
  Tabs: ({ tabs, value, onChange, label }) => h(L.Tabs, { variant: 'underline', semantics: 'tablist', ariaLabel: label, value, onChange, options: tabs.map((t) => ({ value: t.id, label: t.count ? t.label + ' (' + t.count + ')' : t.label })) }),
  Segmented: ({ options, value, onChange, label }) => h(L.ToggleGroup, { ariaLabel: label, type: 'single', value, onChange, options: options.map(([v, l]) => ({ value: v, label: l })), size: 'sm' }),
  Item: (i, n, on) => h(L.AttentionItem, { key: i.id, category: i.cat, actionLabel: i.action, onAction: on, reveal: true, index: n }, i.text),
  Chart: ({ chart }) => h(L.LineChart, {
    label: chart.title, title: chart.title, categories: chart.categories, series: chart.series, height: 240,
    valueFormat: (v) => v.toFixed(1) + ' ' + chart.unit, markers: true, legend: true, showTable: true,
  }),
  extras: true,
};

const kitFor = (sys) => (sys === 'lynn' ? { ...lynnKit, lib: L } : { ...agenticKit, lib: A });
const crumbs = (screen) => { const c = SCREENS.find((s) => s.id === screen).crumb; return c.map((label, i) => (i < c.length - 1 ? { label, href: '#aw-stage' } : { label })); };

/* Agentic has no chart component (GAPS.md); this one is hand-built from its chart tokens. */
function AgChart({ chart }) {
  const W = 640, H = 240, P = { l: 40, r: 16, t: 16, b: 28 };
  const all = chart.series.flatMap((s) => s.data);
  const lo = Math.floor(Math.min(...all) - 0.2), hi = Math.ceil(Math.max(...all) + 0.1);
  const x = (i) => P.l + (i * (W - P.l - P.r)) / (chart.categories.length - 1);
  const y = (v) => P.t + ((hi - v) * (H - P.t - P.b)) / (hi - lo);
  const ticks = [lo, (lo + hi) / 2, hi];
  const colors = ['var(--agentic-chart-2)', 'var(--agentic-chart-1)'];
  const summary = chart.title + ': ' + chart.series.map((s) => s.name + ' from ' + s.data[0].toFixed(1) + ' to ' + s.data[s.data.length - 1].toFixed(1) + ' ' + chart.unit).join('; ') + '.';
  return h('figure', { 'data-nds-source': 'hand-built', className: 'aw-agchart' },
    h('figcaption', null, chart.title),
    h('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': summary, preserveAspectRatio: 'xMidYMid meet' },
      ticks.map((t) => h('g', { key: t }, h('line', { x1: P.l, x2: W - P.r, y1: y(t), y2: y(t), stroke: 'var(--agentic-border-subtle)' }), h('text', { x: P.l - 6, y: y(t) + 4, textAnchor: 'end', fill: 'var(--agentic-fg-secondary)', fontSize: 11 }, t.toFixed(1)))),
      chart.categories.map((c, i) => h('text', { key: c, x: x(i), y: H - 8, textAnchor: 'middle', fill: 'var(--agentic-fg-secondary)', fontSize: 11 }, c)),
      chart.series.map((s, si) => h('g', { key: s.name },
        h('polyline', { fill: 'none', stroke: colors[si], strokeWidth: 2, strokeLinejoin: 'round', points: s.data.map((v, i) => x(i) + ',' + y(v)).join(' ') }),
        s.data.map((v, i) => h('circle', { key: i, cx: x(i), cy: y(v), r: 3, fill: 'var(--agentic-bg-base)', stroke: colors[si], strokeWidth: 2 })))),
    ),
    h('div', { className: 'aw-legend' }, chart.series.map((s, si) => h('span', { key: s.name }, h('i', { style: { background: colors[si] } }), s.name))));
}

/* ------------------------------------------------------------------ */
/* screens                                                            */
/* ------------------------------------------------------------------ */
function Heading({ children }) { return h('h2', { className: 'aw-h' }, children); }

function HomeScreen({ K, submitAsk }) {
  const C = K.lib;
  const [filter, setFilter] = useState('all');
  const [ask, setAsk] = useState('');
  const [scope, setScope] = useState('all');
  const count = (c) => (c === 'all' ? HOME.feed.length : HOME.feed.filter((i) => i.cat === c).length);
  const items = HOME.feed.filter((i) => filter === 'all' || i.cat === filter);
  return div({ className: 'aw-screen' },
    h(Heading, null, "Today's briefing"),
    h(C.AiBriefingCard, { ...HOME.briefing, label: "Today's briefing", onRefresh: noop }),
    div({ className: 'aw-grid3' }, HOME.kpis.map(K.Kpi)),
    h(C.AttentionFeed, {
      title: 'Needs your attention', activeFilter: filter, onFilterChange: setFilter,
      filters: HOME.feedCats.map(([id, label]) => ({ id, label, count: count(id) })),
    }, items.map((i, n) => K.Item(i, n, noop))),
    div({ className: 'aw-chips' }, HOME.suggestions.map((s) => h(C.SuggestionChip, { key: s, onClick: () => submitAsk(s) }, s))),
    h(C.AskBar, { value: ask, onChange: setAsk, onSubmit: (v) => { submitAsk(typeof v === 'string' && v ? v : ask); setAsk(''); }, scopes: SCOPES, scope, onScopeChange: setScope, placeholder: 'Ask anything about your contact center' }));
}

function Evidence({ C }) {
  return h('p', { className: 'aw-evidence' }, 'Based on 1,284 interactions ', h(C.CitationChip, { count: 1284, noun: 'interactions' }), ' and 214 refund tickets ', h(C.CitationChip, { count: 214, noun: 'refund tickets' }));
}

function AskScreen({ K, sim, submitAsk }) {
  const C = K.lib;
  const { s } = sim;
  const [ask, setAsk] = useState('');
  const [rating, setRating] = useState(null);
  const [scope, setScope] = useState(ASK.scope);
  const streaming = s.phase === 'reasoning' || s.phase === 'answering';
  const settled = s.phase === 'done' || s.phase === 'stopped';
  const send = (v) => { const t = typeof v === 'string' && v ? v : ask; submitAsk(t); setAsk(''); setRating(null); };
  return div({ className: 'aw-screen aw-convo' },
    h(Heading, null, 'Repeat caller patterns'),
    h(C.Message, { role: 'user' }, s.q),
    h(C.Message, { role: 'assistant', streaming },
      K.extras && s.phase === 'reasoning' && s.rlen < 40 ? h('p', { className: 'aw-thinking' }, h(L.ShimmerText, null, 'Reading 1,284 interactions')) : null,
      h(C.ReasoningSection, { streaming: s.phase === 'reasoning', defaultOpen: true }, h('p', null, ASK.reasoning.slice(0, s.rlen))),
      s.alen > 0 ? h(C.StreamingText, { text: ANSWER.slice(0, s.alen), streaming: s.phase === 'answering' }) : null,
      s.phase === 'stopped' ? h('p', { className: 'aw-stopped' }, 'Stopped. The answer above is partial.') : null,
      s.phase === 'done' ? h(Evidence, { C }) : null,
      s.phase === 'done' ? h(C.SourceChips, { sources: ASK.sources, timeRange: ASK.timeRange, onSeeMore: noop }) : null,
      settled ? h(C.FeedbackBar, { rating, onRate: setRating, onCopy: noop, onRetry: () => send(s.q) }) : null,
      s.phase === 'done' ? h(C.FollowUpChips, { suggestions: ASK.followUps, onSelect: (t) => send(t) }) : null),
    h('p', { className: 'aw-sim' }, 'Simulated stream. The answer is sample text and does not change with the question.'),
    h(C.AskBar, { value: ask, onChange: setAsk, onSubmit: send, onStop: sim.stop, streaming, scopes: SCOPES, scope, onScopeChange: setScope, placeholder: 'Ask a follow-up' }));
}

function FiltersRow({ K, defs, ui }) {
  return K.Filters({ defs, idx: ui.filters, cycle: ui.cycle });
}

function OppsScreen({ K, ui }) {
  const C = K.lib;
  const cards = OPPS.cards[ui.groupBy];
  return div({ className: 'aw-screen' },
    h(Heading, null, 'Agent Opportunities'),
    h(FiltersRow, { K, defs: OPPS.filters, ui }),
    div({ className: 'aw-row' },
      K.Segmented({ options: OPPS.groupBy, value: ui.groupBy, onChange: (v) => ui.set({ groupBy: v }), label: 'Group by' }),
      K.Segmented({ options: OPPS.views, value: ui.view, onChange: (v) => ui.set({ view: v }), label: 'View' })),
    h(C.AiBriefingCard, { ...OPPS.briefing, label: 'Opportunities briefing', onRefresh: noop }),
    ui.view === 'full'
      ? div({ className: 'aw-grid2', key: ui.groupBy }, cards.map((c, n) => h(RevealWrap, { K, key: c.title, n }, h(C.RecommendedActionCard, { ...c, onAction: noop }))))
      : h('p', { className: 'aw-sim' }, 'Briefing view. Switch to Full to see all ' + cards.length + ' recommendations.'));
}
function RevealWrap({ K, n, children }) { return h(K.lib.Reveal, { index: n }, children); }

function AnalyzeScreen({ K, ui }) {
  const C = K.lib;
  return div({ className: 'aw-screen' },
    h(Heading, null, 'Analyze'),
    K.Tabs({ tabs: ANALYZE.tabs, value: ui.tab, onChange: (v) => ui.set({ tab: v }), label: 'Analyze sections' }),
    ui.tab !== 'overview'
      ? h('p', { className: 'aw-sim' }, 'This tab is not part of the sample. Switch back to Overview.')
      : h(Fragment, null,
        h(FiltersRow, { K, defs: ANALYZE.filters, ui }),
        h(C.AiBriefingCard, { ...ANALYZE.briefing, label: 'Analysis briefing', onRefresh: noop }),
        K.Chart({ chart: ANALYZE.chart })));
}

/* ------------------------------------------------------------------ */
/* page                                                               */
/* ------------------------------------------------------------------ */
const firstFamily = (v) => (v || '').split(',')[0].replace(/["']/g, '').trim();

function WhatChanges({ system, agTheme }) {
  const { theme } = L.useLynnTheme();
  const agRef = useRef(null);
  const lyRef = useRef(null);
  const [rows, setRows] = useState([]);
  useEffect(() => {
    const ag = getComputedStyle(agRef.current), ly = getComputedStyle(lyRef.current);
    const a = (n) => ag.getPropertyValue('--agentic-' + n).trim().replace(/\s+/g, ' ');
    const l = (n) => ly.getPropertyValue('--lynn-' + n).trim().replace(/\s+/g, ' ');
    const short = (v) => (v.length > 44 ? v.slice(0, 42) + '…' : v);
    setRows([
      ['Type', firstFamily(a('font-sans')) + ', ' + a('text-body-md') + ' body', firstFamily(l('font-family'))],
      ['Radius', a('radius-md') + ' default, ' + a('radius-xl') + ' largest', l('radius-sm') + ', ' + l('radius-md') + ', ' + l('radius-lg')],
      ['Surface', a('bg-card') + ' card on ' + a('bg-shell') + ' shell', l('color-card') + ' card on ' + l('color-bg')],
      ['Elevation', 'Border ' + a('border-subtle') + '; shadow ' + short(a('shadow-card-lift')) + ' only when lifted', 'Raised ' + short(l('shadow-raised'))],
      ['Primary', a('primary'), l('color-blue')],
      ['Motion', a('dur-fast') + ' and ' + a('dur-med') + ', ' + a('ease'), 'Easing ' + l('ease')],
    ]);
  }, [agTheme, theme, system]);
  return h('section', { className: 'aw-changes', 'aria-labelledby': 'aw-changes-h' },
    h('h2', { id: 'aw-changes-h' }, 'What changes'),
    h('p', null, 'Read live from the two token sets for the current themes (Agentic ' + agTheme + ', Lynn ' + theme + ').'),
    h('table', null,
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Property'), h('th', { scope: 'col', className: system === 'agentic' ? 'is-on' : '' }, 'Agentic'), h('th', { scope: 'col', className: system === 'lynn' ? 'is-on' : '' }, 'Lynn'))),
      h('tbody', null, rows.map(([p, x, y]) => h('tr', { key: p }, h('th', { scope: 'row' }, p), h('td', null, x), h('td', null, y))))),
    h('div', { ref: agRef, className: 'aw-probe' + (agTheme === 'dark' ? ' dark' : ''), hidden: true }),
    h('div', { ref: lyRef, className: 'aw-probe', hidden: true }));
}

function Workspace() {
  const reduced = useReduced();
  const { theme: lynnTheme } = L.useLynnTheme();
  const [system, setSystem] = useState(() => store.get(LS.system, ['agentic', 'lynn'], 'agentic'));
  const [agTheme, setAgTheme] = useState(() => store.get(LS.agTheme, ['light', 'dark'], 'light'));
  const [screen, setScreen] = useState('home');
  const [persona, setPersona] = useState('all');
  const [glow, setGlow] = useState(false);
  const [ui, setUi] = useState({ filters: {}, groupBy: 'topics', view: 'full', tab: 'overview' });
  const sim = useAskSim(reduced);
  const K = kitFor(system);

  useEffect(() => { store.set(LS.system, system); }, [system]);
  useEffect(() => { store.set(LS.agTheme, agTheme); }, [agTheme]);
  useEffect(() => { store.set(LS.lynnTheme, lynnTheme); }, [lynnTheme]);

  const set = (p) => setUi((u) => ({ ...u, ...p }));
  /* Opps and Analyze both have date and channel filters; keep their picks apart with a prefix. */
  const mkUi = (prefix, defs) => ({
    ...ui, set,
    filters: Object.fromEntries(defs.map((d) => [d.id, ui.filters[prefix + d.id] || 0])),
    cycle: (id, to) => setUi((u) => {
      const d = defs.find((x) => x.id === id);
      const cur = u.filters[prefix + id] || 0;
      return { ...u, filters: { ...u.filters, [prefix + id]: typeof to === 'number' ? to : (cur + 1) % d.options.length } };
    }),
  });
  const oppsApi = mkUi('o-', OPPS.filters);
  const anApi = mkUi('a-', ANALYZE.filters);

  const submitAsk = (q) => { setScreen('ask'); sim.start(q); };
  const go = (s) => setScreen(s);

  const onMove = (e) => {
    if (!K.extras) return;
    setGlow(!!e.target.closest('.lynn-appshell-header, .lynn-appshell-rail, .lynn-appshell-personas'));
  };

  const body = screen === 'home' ? h(HomeScreen, { K, submitAsk })
    : screen === 'ask' ? h(AskScreen, { K, sim, submitAsk })
    : screen === 'opps' ? h(OppsScreen, { K, ui: oppsApi })
    : h(AnalyzeScreen, { K, ui: anApi });

  const shell = K.Shell({ screen, persona, setPersona, go, children: div({ className: 'aw-main' }, body) });

  return h(Fragment, null,
    div({ className: 'aw-controls' },
      div({ className: 'aw-control aw-control--system' },
        h('span', { className: 'aw-control__label', id: 'aw-sys-l' }, 'Design system'),
        h(L.Tabs, { variant: 'elevated', semantics: 'radiogroup', ariaLabel: 'Design system', value: system, onChange: followFocus('Design system', setSystem), options: [{ value: 'agentic', label: 'Agentic' }, { value: 'lynn', label: 'Lynn' }] })),
      div({ className: 'aw-control' },
        h('span', { className: 'aw-control__label' }, 'Theme'),
        system === 'lynn'
          ? h(L.ThemeToggle, { showLabels: true })
          : h(L.Tabs, { variant: 'pill', semantics: 'radiogroup', ariaLabel: 'Agentic theme', value: agTheme, onChange: followFocus('Agentic theme', setAgTheme), options: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }] }))),
    h(WhatChanges, { system, agTheme }),
    div({ className: 'aw-screens' },
      h(L.Tabs, { variant: 'underline', semantics: 'tablist', ariaLabel: 'Screen', value: screen, onChange: followFocus('Screen', setScreen), options: SCREENS.map((s) => ({ value: s.id, label: s.label })) })),
    div({
      id: 'aw-stage', role: 'region', 'aria-label': 'Workspace preview, ' + K.name,
      className: 'aw-stage aw-stage--' + system + (system === 'agentic' && agTheme === 'dark' ? ' dark' : ''),
      onPointerMove: onMove, onPointerLeave: () => setGlow(false),
    }, shell, K.extras ? h(L.CursorGlow, { size: 360, enabled: glow && !reduced }) : null));
}

/* ------------------------------------------------------------------ */
/* chrome                                                             */
/* ------------------------------------------------------------------ */
const DOC_PAGES = (window.NiceEffects && window.NiceEffects.docPages) || [];
const railPages = DOC_PAGES.map((p) => ({ href: './' + p.href, label: p.label }));
const railGroups = (DOC_PAGES.find((p) => p.href === PAGE) || {}).groups || [];
const FOOTER_COLUMNS = [
  { title: 'Product', links: [
    { label: 'Overview', href: './index.html' }, { label: 'Install Guide', href: './install-guide.html' }, { label: 'Update Guide', href: './update-guide.html' },
    { label: 'Native Tools & Skills', href: './claude-skills.html' }, { label: 'The Suite', href: './the-suite.html' } ] },
  { title: 'Learn', links: [{ label: 'Use Cases', href: './use-cases.html' }, { label: 'Scoring', href: './scoring.html' }, { label: 'Roadmap', href: './roadmap.html' }] },
  { title: 'Reference', links: [
    { label: 'Release Notes', href: './release-notes.html' }, { label: 'Troubleshooting', href: './troubleshooting.html' }, { label: 'FAQ', href: './faq.html' },
    { label: 'Tools', href: './tools.html' }, { label: 'Marketplace', href: './marketplace.html' }, { label: 'Internal', href: './lynn.html' },
    { label: 'Agentic', href: './agentic.html' }, { label: 'Agentic Workspace', href: './agentic-workspace.html', active: true } ] },
];
function ThemeBridge() {
  const { theme } = L.useLynnTheme();
  useEffect(() => { document.documentElement.setAttribute('data-lynn-theme', theme); }, [theme]);
  return null;
}
const portal = (node, id) => { const host = document.getElementById(id); return host ? createPortal(node, host) : null; };

function App() {
  const unlocked = true; // the site-wide access gate was removed
  const [railCollapsed, setRailCollapsed] = useState(() => { try { return localStorage.getItem(RAIL_KEY) === '1'; } catch (e) { return false; } });
  useEffect(() => { document.documentElement.classList.remove('lynn-gate-pending'); }, []);
  const setRail = (c) => { setRailCollapsed(c); try { localStorage.setItem(RAIL_KEY, c ? '1' : '0'); } catch (e) { /* ignore */ } };
  return h(Fragment, null,
    h(ThemeBridge),
    unlocked && h(Fragment, null,
      portal(h(L.Nav, { logoHref: './index.html', cta: h(Fragment, null, [h(L.ThemeToggle, { key: 't', showLabels: false }), h('a', { key: 'd', className: 'nav-download', href: './downloads/NiCE-Designer-V11.6.zip', 'data-latest-link': '', download: '' }, 'Download')]) }), 'aw-nav-root'),
      portal(h(L.DocRail, { mode: 'pages', pages: railPages, groups: railGroups, activeHref: './' + PAGE, searchable: true, collapsed: railCollapsed, onToggle: setRail }), 'aw-docrail-root'),
      portal(h(L.Hero, {
        eyebrow: 'Demo · Same screens, two design systems',
        heading: 'Agentic Workspace',
        subtitle: 'Four workspace screens rebuilt from sample data. Flip the toggle and the same data renders with Agentic or with Lynn.',
      }), 'aw-hero-root'),
      portal(h('section', { className: 'aw-section', id: 'aw-demo' }, h(Workspace)), 'aw-content-root'),
      portal(h(L.Footer, { columns: FOOTER_COLUMNS }), 'aw-footer-root')));
}

createRoot(document.getElementById('aw-app-root')).render(h(L.ThemeProvider, { defaultTheme: store.get(LS.lynnTheme, ['lynn', 'light', 'dark'], 'lynn') }, h(App)));
