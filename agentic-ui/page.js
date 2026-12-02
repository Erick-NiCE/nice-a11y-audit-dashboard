/* agentic.html mount script. One React tree: lynn-ui chrome (nav, rail, gate,
   footer) plus the Agentic specimens and live components from ./dist. */
import { createElement as h, Fragment, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { AccessGate, DocRail, Footer, Hero, Nav, ThemeProvider, ThemeToggle, useLynnTheme } from '../lynn-ui/dist/index.js?v=2';
import {
  AiBriefingCard, AiLabel, AppShell, AskBar, AttentionFeed, AttentionItem, BreadcrumbBar, CitationChip, CountBadge,
  EmptyState, FeedbackBar, FilterBar, FollowUpChips, GaugeRing, KpiTile, Message, PageTabs, PersonaTabs, PulseDot,
  ReasoningSection, RecommendedActionCard, Reveal, SegmentedToggle, ShimmerText, Sidebar, Skeleton, SourceChips,
  StatusTag, StreamingText, SuggestionChip, Timeline, TopNav, Stepper,
} from './dist/index.js';

const PAGE = 'agentic.html';
const TEAMS_HREF = 'https://teams.microsoft.com/l/chat/0/0?users=erick.mathews@nice.com';
const RAIL_KEY = 'nice-doc-rail-collapsed';

const el = h;
const div = (props, ...kids) => h('div', props, ...kids);

/* ------------------------------------------------------------------ */
/* helpers                                                            */
/* ------------------------------------------------------------------ */

/** One light stage and one dark stage side by side. `render(theme)` fills each. */
function Pair({ title, render }) {
  return div({ className: 'agp-pair' },
    ['light', 'dark'].map((theme) =>
      div({ key: theme, className: 'agp-stage' + (theme === 'dark' ? ' dark' : '') },
        h('span', { className: 'agp-stage__tag' }, (title ? title + ' · ' : '') + (theme === 'dark' ? 'Dark' : 'Light')),
        render(theme))));
}

/** A swatch that reads its own resolved token value, so it can never drift from tokens.css. */
function Swatch({ token, name }) {
  const chip = useRef(null);
  const [val, setVal] = useState('');
  useEffect(() => {
    if (!chip.current) return;
    const v = getComputedStyle(chip.current).getPropertyValue('--agentic-' + token).trim();
    setVal(v.replace(/\s+/g, ' '));
  }, [token]);
  return div({ className: 'agp-sw' },
    h('div', { ref: chip, className: 'agp-sw__chip', style: { background: 'var(--agentic-' + token + ')' } }),
    div({ className: 'agp-sw__meta' },
      h('span', { className: 'agp-sw__name' }, name || token),
      h('span', { className: 'agp-sw__val' }, val || ' ')));
}

const swatches = (items) => div({ className: 'agp-swatches' }, items.map(([t, n]) => h(Swatch, { key: t, token: t, name: n })));

function Block({ id, title, desc, children }) {
  return h(Fragment, null,
    h('h3', { className: 'agp-sub', id }, title),
    desc ? h('p', { className: 'agp-subdesc' }, desc) : null,
    children);
}

function Section({ id, label, title, desc, children }) {
  return h('section', { className: 'agp-section', id },
    h('p', { className: 'agp-label' }, label),
    h('h2', { className: 'agp-title' }, title),
    desc ? h('p', { className: 'agp-desc' }, desc) : null,
    children);
}

/* ------------------------------------------------------------------ */
/* foundations                                                        */
/* ------------------------------------------------------------------ */

function Foundations() {
  return h(Fragment, null,
    h(Block, { id: 'ag-color', title: 'Color', desc: 'Every value is read live from the stylesheet on this page. Surfaces, text, borders, primary and status come from Lyra by reference.' },
      h(Pair, {
        title: 'Color',
        render: () => h(Fragment, null,
          h('h4', null, 'Surface'), swatches([['bg-base', 'bg-base'], ['bg-canvas', 'bg-canvas'], ['bg-shell', 'bg-shell'], ['bg-card', 'bg-card']]),
          h('h4', null, 'Text and border'), swatches([['fg-default', 'fg-default'], ['fg-secondary', 'fg-secondary'], ['fg-disabled', 'fg-disabled'], ['fg-link', 'fg-link'], ['border-subtle', 'border-subtle'], ['border-default', 'border-default'], ['border-strong', 'border-strong']]),
          h('h4', null, 'Primary'), swatches([['primary', 'primary'], ['primary-hover', 'primary-hover'], ['primary-pressed', 'primary-pressed'], ['primary-subtle', 'primary-subtle'], ['ring', 'ring (focus)']]),
          h('h4', null, 'Status'), swatches([['critical', 'critical'], ['critical-bg', 'critical-bg'], ['success', 'success'], ['success-bg', 'success-bg'], ['warning', 'warning'], ['warning-bg', 'warning-bg'], ['info', 'info'], ['info-bg', 'info-bg']])),
      })),

    h(Block, { id: 'ag-ai', title: 'AI layer and gradient', desc: 'The new part. Four accents, one soft gradient surface, one purple label color. The gradient is for AI surfaces only, never generic chrome.' },
      h(Pair, {
        title: 'AI layer',
        render: () => h(Fragment, null,
          h('h4', null, 'Accents'),
          div({ className: 'agp-ai-dots' }, [['ai-blue', 'blue'], ['ai-purple', 'purple'], ['ai-pink', 'pink'], ['ai-orange', 'orange']].map(([t, n]) =>
            h('span', { key: t, className: 'agp-ai-dot' }, h('i', { style: { background: 'var(--agentic-' + t + ')' } }), n))),
          h('h4', null, 'AI surface'),
          div({ className: 'agp-ai-surface' },
            h(AiLabel, null, 'AI'),
            h('span', null, 'Handle time is improving, but two queues are drifting above target.')),
          h('h4', null, 'AI tokens'), swatches([['ai-label', 'ai-label'], ['ai-border', 'ai-border'], ['ai-chip-bg', 'ai-chip-bg']]),
          h('h4', null, 'Chart ramp'),
          div({ className: 'agp-rampbar', role: 'img', 'aria-label': 'Five chart colors, chart-1 to chart-5' },
            [1, 2, 3, 4, 5].map((n) => h('i', { key: n, style: { background: 'var(--agentic-chart-' + n + ')' } }))),
          h('p', { className: 'agp-subdesc', style: { margin: '8px 0 0', fontSize: 12 } }, 'chart-1 to chart-5. Tokens only: there is no chart component.')),
      })),

    h(Block, { id: 'ag-type', title: 'Type', desc: 'Inter at seven sizes and three weights. 13px shows up in the demo but is an off-scale outlier, so it is not a token.' },
      h(Pair, {
        title: 'Type',
        render: () => h(Fragment, null,
          [['h1 28/600', 28, 600, 'Needs your attention'], ['h2 24/600', 24, 600, 'Weekly briefing'], ['h3 20/600', 20, 600, 'Queue health'], ['h4 18/600', 18, 600, 'Handle time'], ['body-lg 16/400', 16, 400, 'Average handle time fell 8.2% this week.'], ['body-md 14/400', 14, 400, 'Average handle time fell 8.2% this week.'], ['caption 12/500', 12, 500, 'Based on 312 conversations']].map(([k, s, w, t]) =>
            div({ key: k, className: 'agp-type-row' }, h('code', null, k), h('span', { style: { fontSize: s, fontWeight: w, lineHeight: 1.25 } }, t))),
          div({ className: 'agp-type-row' }, h('code', null, 'weights'), h('span', null, h('span', { style: { fontWeight: 400 } }, 'Regular 400'), '  ', h('span', { style: { fontWeight: 500 } }, 'Medium 500'), '  ', h('span', { style: { fontWeight: 600 } }, 'Semibold 600')))),
      })),

    h(Block, { id: 'ag-shape', title: 'Radius, spacing and elevation', desc: 'Radius runs 4 to 16 with md (8) as the default. Spacing is a 4px base. Cards use a 1px border, not a shadow. Only overlays and lifted cards get one.' },
      h(Pair, {
        title: 'Shape',
        render: () => h(Fragment, null,
          h('h4', null, 'Radius'),
          div({ className: 'agp-radii' }, [['xs', 4], ['sm', 6], ['md', 8], ['lg', 12], ['xl', 16], ['full', 9999]].map(([n, v]) =>
            div({ key: n, className: 'agp-radius-wrap' }, div({ className: 'agp-radius', style: { borderRadius: 'var(--agentic-radius-' + n + ')' } }), n + (v < 999 ? ' ' + v : '')))),
          h('h4', null, 'Spacing'),
          div({ className: 'agp-space' }, [['1', 4], ['2', 8], ['3', 12], ['4', 16], ['6', 24], ['8', 32], ['12', 48]].map(([n, v]) =>
            div({ key: n }, h('i', { style: { height: v } }), n))),
          h('h4', null, 'Elevation'),
          div({ className: 'agp-elev' },
            div({ style: { border: '1px solid var(--agentic-border-subtle)' } }, h('b', null, 'Card'), h('span', null, '1px border')),
            div({ style: { boxShadow: 'var(--agentic-shadow-card-lift)' } }, h('b', null, 'Card lift'), h('span', null, 'shadow-card-lift')),
            div({ style: { boxShadow: 'var(--agentic-shadow-overlay)' } }, h('b', null, 'Overlay'), h('span', null, 'shadow-overlay')))),
      })),

    h(Block, { id: 'ag-motion', title: 'Motion', desc: 'State changes take 150ms, expand and collapse take 200ms, on one easing curve. Everything switches off under reduced motion.' },
      h(MotionSpecimen)));
}

function MotionSpecimen() {
  const [go, setGo] = useState(false);
  const [n, setN] = useState(0);
  const wide = useRef(null);
  useEffect(() => {
    if (wide.current) wide.current.style.setProperty('--agp-travel', Math.max(60, wide.current.clientWidth - 40) + 'px');
  });
  return h(Pair, {
    title: 'Motion',
    render: () => h(Fragment, null,
      div({ className: 'agp-row', style: { marginBottom: 12 } },
        h('button', { type: 'button', className: 'ag-btn ag-btn--primary', onClick: () => setGo((v) => !v) }, go ? 'Move back' : 'Move'),
        h('button', { type: 'button', className: 'ag-btn', onClick: () => setN((v) => v + 1) }, 'Replay reveal')),
      h('p', { className: 'agp-trackname' }, 'dur-fast 150ms · hover, state'),
      div({ ref: wide, className: 'agp-track agp-track--fast' + (go ? ' go' : '') }, h('i')),
      h('p', { className: 'agp-trackname' }, 'dur-med 200ms · expand, collapse'),
      div({ className: 'agp-track agp-track--med' + (go ? ' go' : '') }, h('i')),
      h('p', { className: 'agp-trackname' }, 'ease cubic-bezier(0.4, 0, 0.2, 1)'),
      div({ className: 'agp-row', style: { marginTop: 14 } }, h(ShimmerText, null, 'Thinking'), h(PulseDot, { label: 'Agent running', showLabel: true })),
      div({ key: n, className: 'agp-stack', style: { marginTop: 14 } },
        [0, 1, 2].map((i) => h(Reveal, { key: i, index: i }, h(AttentionItem, { category: ['signal', 'automate', 'improve'][i], actionLabel: 'Open' }, ['Abandon rate rose on billing.', 'Password resets can be automated.', 'Greeting compliance is below target.'][i]))))),
  });
}

/* ------------------------------------------------------------------ */
/* components                                                         */
/* ------------------------------------------------------------------ */

const ANSWER = 'Average handle time on **voice** fell 8.2% this week. The biggest driver was *password-reset* calls, which dropped from 14% to 9% of volume after the new self-service flow.\n\n- Two queues are still above target\n- Weekend staffing is the main risk';

const SECTIONS = {
  all: [{ id: 'main', items: [
    { id: 'home', label: 'Home', icon: 'home', active: true },
    { id: 'analyze', label: 'Analyze', icon: 'chart', defaultOpen: true, children: [{ id: 'overview', label: 'Overview' }, { id: 'scorecard', label: 'Guardian AI Scorecard' }] },
    { id: 'conv', label: 'Conversations', icon: 'chat' },
  ] }],
  qa: [{ id: 'main', items: [{ id: 'home', label: 'Home', icon: 'home', active: true }, { id: 'eval', label: 'Evaluations', icon: 'file' }] }],
  wfm: [{ id: 'main', items: [{ id: 'home', label: 'Home', icon: 'home', active: true }, { id: 'sched', label: 'Schedules', icon: 'folder' }] }],
};
const PERSONAS = [{ id: 'all', label: 'All use cases' }, { id: 'qa', label: 'QA' }, { id: 'wfm', label: 'WFM' }];
const noop = () => {};

function Stage({ theme, flush, children }) {
  return div({ className: 'agp-stage' + (theme === 'dark' ? ' dark' : '') + (flush ? ' agp-stage--flush' : '') }, children);
}

function ShellDemo({ theme }) {
  const [persona, setPersona] = useState('all');
  const [tab, setTab] = useState('overview');
  const [seg, setSeg] = useState('topics');
  return h(Stage, { theme, flush: true },
    div({ className: 'agp-shellwrap' },
      h(AppShell, {
        topNav: h(TopNav, { productName: 'Agentic Workspace', release: 'December 2026', notificationCount: 3, initials: 'EM', userName: 'Erick M' }),
        personaTabs: h(PersonaTabs, { personas: PERSONAS, value: persona, onChange: setPersona }),
        sidebar: h(Sidebar, { sections: SECTIONS[persona], savedArtifacts: [{ id: 's1', label: 'Weekly QA review', icon: 'file' }], sharedWithMe: [{ id: 'sh1', label: 'Queue health', icon: 'chart' }] }),
        breadcrumb: h(BreadcrumbBar, { items: [{ label: 'Home', href: '#ag-shell' }, { label: 'Analyze', href: '#ag-shell' }, { label: 'Overview' }], onAsk: noop }),
      },
        h(PageTabs, { ariaLabel: 'Analyze sections', value: tab, onChange: setTab, tabs: [{ id: 'overview', label: 'Overview' }, { id: 'goals', label: 'Goals' }, { id: 'score', label: 'Scorecard', count: 4 }] }),
        div({ role: 'tabpanel', className: 'agp-row' }, h(SegmentedToggle, { ariaLabel: 'View', value: seg, onChange: setSeg, options: [{ value: 'topics', label: 'Topics' }, { value: 'categories', label: 'Categories' }] })),
        div({ className: 'agp-grid3' },
          h(KpiTile, { label: 'Average handle time', value: '6:42', delta: '-8.2%', deltaTone: 'good', scope: 'All voice queues', period: 'Last 7 days', status: 'success' }),
          h(KpiTile, { label: 'Conversations', value: '12,418', delta: '+1.1%', scope: 'All channels', period: 'Last 7 days' })))));
}

function AiDemo({ theme }) {
  const [filter, setFilter] = useState('all');
  const items = [
    { c: 'signal', t: 'Abandon rate on the billing queue rose 12% since Monday.', a: 'Investigate' },
    { c: 'automate', t: 'Password-reset calls can be handled by a flow.', a: 'Review' },
    { c: 'improve', t: 'Greeting compliance is 6 points under target for new agents.', a: 'Coach' },
    { c: 'knowledge', t: 'No article covers the new refund policy.', a: 'Draft' },
  ].filter((i) => filter === 'all' || i.c === filter);
  return h(Stage, { theme },
    div({ className: 'agp-stack' },
      h(AiBriefingCard, {
        narrative: 'Handle time is improving, but two queues are drifting above target. Self-service resolved more password resets, freeing about 40 agent hours.',
        stats: [{ label: 'queues at risk', value: '2', tone: 'critical' }, { label: 'hours saved', value: '40', tone: 'success' }, { label: 'conversations', value: '12.4k' }],
        actions: [{ title: 'Automate password-reset calls', body: 'These follow a fixed script in 92% of cases.', value: 'Save 4.2 hrs/week', actionLabel: 'Review' }],
        onRefresh: noop, sourcesNote: 'Based on Conversations and Queue metrics, last 7 days',
      }),
      div({ className: 'agp-grid3' },
        h(KpiTile, { label: 'Average handle time', value: '6:42', delta: '-8.2%', deltaTone: 'good', scope: 'All voice queues', period: 'Last 7 days', status: 'success', onEdit: noop, onRemove: noop }),
        h(KpiTile, { label: 'Abandon rate', value: '7.4%', delta: '+12%', deltaTone: 'bad', scope: 'Billing', period: 'Last 7 days', status: 'critical', onEdit: noop }),
        h(KpiTile, { label: 'Conversations', value: '12,418', delta: '+1.1%', scope: 'All channels', period: 'Last 7 days' })),
      h(RecommendedActionCard, { title: 'Add a refund-policy article', body: 'No knowledge article covers it, and 31 conversations asked.', value: 'Prevent about 31 calls/week', actionLabel: 'Draft article' }),
      h(AttentionFeed, {
        title: 'Needs your attention', activeFilter: filter, onFilterChange: setFilter,
        filters: [{ id: 'all', label: 'All', count: 4 }, { id: 'signal', label: 'Signal', count: 1 }, { id: 'automate', label: 'Automate', count: 1 }, { id: 'improve', label: 'Improve', count: 1 }, { id: 'knowledge', label: 'Knowledge', count: 1 }],
      }, items.map((i, n) => h(Reveal, { key: i.t, index: n }, h(AttentionItem, { category: i.c, actionLabel: i.a }, i.t)))),
      div({ className: 'agp-row' }, h(SuggestionChip, null, 'What changed in handle time this week?'), h(AiLabel, null, 'AI'))));
}

function ConvoDemo({ theme }) {
  const [ask, setAsk] = useState('');
  const [rating, setRating] = useState(null);
  const [len, setLen] = useState(ANSWER.length);
  const [streaming, setStreaming] = useState(false);
  useEffect(() => {
    if (!streaming) return undefined;
    const t = setInterval(() => setLen((n) => { if (n >= ANSWER.length) { setStreaming(false); return n; } return n + 3; }), 40);
    return () => clearInterval(t);
  }, [streaming]);
  const replay = () => { setLen(0); setStreaming(true); };
  return h(Stage, { theme },
    div({ className: 'agp-convo' },
      h(Message, { role: 'user' }, 'Why did handle time drop this week?'),
      h(Message, { role: 'assistant' },
        h(ReasoningSection, { streaming, defaultOpen: true }, h('p', null, 'Compared call drivers week over week, then checked queue staffing.')),
        h(StreamingText, { text: ANSWER.slice(0, len), streaming }),
        !streaming ? h('p', null, 'Based on 312 calls ', h(CitationChip, { count: 312, noun: 'conversations' })) : null,
        !streaming ? h(SourceChips, { sources: [{ id: 'c', label: 'Conversations' }, { id: 'q', label: 'Queue metrics' }], timeRange: 'Last 7 days', onSeeMore: noop }) : null,
        !streaming ? h(FeedbackBar, { rating, onRate: setRating, onCopy: noop, onRetry: replay }) : null,
        !streaming ? h(FollowUpChips, { suggestions: ['Which queues are still above target?', 'Show weekend staffing'], onSelect: noop }) : null),
      h(AskBar, { value: ask, onChange: setAsk, onSubmit: () => { setAsk(''); replay(); }, onStop: () => setStreaming(false), streaming, scopes: [{ id: 'all', label: 'All conversations' }, { id: 'voice', label: 'Voice only' }], scope: 'all', onScopeChange: noop })));
}

function DataDemo({ theme }) {
  const [tab, setTab] = useState('overview');
  const [seg, setSeg] = useState('topics');
  return h(Stage, { theme },
    div({ className: 'agp-stack' },
      h(FilterBar, { filters: [{ id: 'date', label: 'Date', value: 'Last 7 days' }, { id: 'channel', label: 'Channel', value: 'Voice' }, { id: 'project', label: 'Project' }], onFilterClick: noop, onAddFilter: noop }),
      div({ className: 'agp-row' },
        h(SegmentedToggle, { ariaLabel: 'View', value: seg, onChange: setSeg, options: [{ value: 'topics', label: 'Topics' }, { value: 'categories', label: 'Categories' }] })),
      h(PageTabs, { ariaLabel: 'Sections', value: tab, onChange: setTab, tabs: [{ id: 'overview', label: 'Overview' }, { id: 'goals', label: 'Goals' }, { id: 'score', label: 'Scorecard', count: 4 }] }),
      div({ className: 'agp-row' },
        h(CountBadge, { count: 3, tone: 'critical', label: 'unread' }), h(CountBadge, { count: 120 }), h(CountBadge, { count: 7, tone: 'ai' }),
        ['success', 'warning', 'critical', 'info', 'neutral', 'ai'].map((s) => h(StatusTag, { key: s, status: s }, { success: 'On track', warning: 'At risk', critical: 'Breached', info: 'Info', neutral: 'Draft', ai: 'AI generated' }[s]))),
      h(EmptyState, { icon: 'chat', title: 'No conversations yet', description: 'Conversations appear here once agents handle contacts.', action: h('button', { type: 'button', className: 'ag-btn ag-btn--primary' }, 'Connect a channel') })));
}

function MotionStateDemo({ theme }) {
  return h(Stage, { theme },
    div({ className: 'agp-stack' },
      div({ className: 'agp-row' },
        h(ShimmerText, null, 'Thinking'),
        h(PulseDot, { label: 'Agent running', showLabel: true }),
        h(PulseDot, { tone: 'success', label: 'Idle', showLabel: true, pulse: false }),
        h(GaugeRing, { value: 86, label: 'QA score' }),
        h(GaugeRing, { value: 42, label: 'Coverage', tone: 'critical', size: 56 })),
      h(Skeleton, { lines: 3, label: 'Loading briefing' }),
      h(Timeline, { label: 'Agent steps', steps: [{ id: '1', title: 'Read the question', status: 'done', detail: '0.3s' }, { id: '2', title: 'Searched 3 data sources', status: 'active' }, { id: '3', title: 'Write the answer', status: 'pending' }] }),
      h(Stepper, { label: 'Progress', steps: [{ id: '1', title: 'Scope', status: 'done' }, { id: '2', title: 'Analyze', status: 'active' }, { id: '3', title: 'Recommend', status: 'pending' }] })));
}

function Components() {
  const [theme, setTheme] = useState('light');
  const groups = [
    ['ag-shell', 'Shell', 'AppShell, TopNav, PersonaTabs, Sidebar, BreadcrumbBar. Switch persona to swap the sidebar.', ShellDemo],
    ['ag-ai-surfaces', 'AI surfaces', 'AiBriefingCard, KpiTile, RecommendedActionCard, AttentionFeed, SuggestionChip. Filter the feed.', AiDemo],
    ['ag-conversation', 'Conversation', 'Message, ReasoningSection, StreamingText, CitationChip, SourceChips, FeedbackBar, FollowUpChips, AskBar. Send a question, or press retry, to stream an answer.', ConvoDemo],
    ['ag-data', 'Data views', 'FilterBar, SegmentedToggle, PageTabs, CountBadge, StatusTag, EmptyState.', DataDemo],
    ['ag-motion-state', 'Motion and state', 'ShimmerText, PulseDot, Skeleton, Timeline, Stepper, GaugeRing. Carried over from Lynn and restyled to Agentic tokens.', MotionStateDemo],
  ];
  return h(Fragment, null,
    div({ className: 'agp-toolbar' },
      h('span', { id: 'ag-theme-label' }, 'Preview theme'),
      h('div', { className: 'agp-stage', style: { padding: 6, borderRadius: 999 }, 'data-theme-switch': '' },
        h(SegmentedToggle, { ariaLabel: 'Preview theme', value: theme, onChange: setTheme, options: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }] }))),
    groups.map(([id, t, d, C]) => h(Block, { key: id, id, title: t, desc: d }, h(C, { theme }))));
}

/* ------------------------------------------------------------------ */
/* prompt, gaps                                                       */
/* ------------------------------------------------------------------ */

const PROMPT = `Build this screen with Agentic, the NiCE Designer Suite's AI design system. Agentic is Lyra's tokens and type plus an AI layer (briefings, conversation, reasoning, sources, recommendations).

Use the real agentic-ui components (class prefix ag-, each root carries data-nds-source="agentic") and load agentic-ui/dist/agentic-ui.css. Light is the default; add class "dark" to an ancestor for dark.

Rules:
- Never hardcode a color. Use --agentic-* tokens.
- The AI gradient (--agentic-ai-surface) is for AI surfaces only, never generic chrome.
- Label anything AI-generated (sparkle plus AI label) and show its sources when it makes a claim.
- WCAG 2.2 AA, visible focus ring, streaming text in aria-live="polite", motion off under reduced motion.
- Do not draw the gaps (approval gate, tool-call trace, agent plan, handoff, agent presence, undo, confidence, error and "agent could not" states). If the screen needs one, build it by hand, mark it data-nds-source="hand-built" and list it in a GAPS.md.
- For modals, tooltips, toasts and form controls beyond AskBar, use the real Lyra components and say so.

Screen to build: <describe it here>`;

function PromptBox() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(PROMPT); setDone(true); setTimeout(() => setDone(false), 1800); } catch (e) { /* user can select the text */ }
  };
  return div({ className: 'agp-prompt' },
    div({ className: 'agp-prompt__bar' }, h('span', null, 'Prompt for Claude Design or Claude Code'),
      h('button', { type: 'button', className: 'agp-copybtn', onClick: copy }, done ? 'Copied' : 'Copy prompt'),
      h('span', { className: 'sr-only', role: 'status', 'aria-live': 'polite', style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, done ? 'Prompt copied' : '')),
    h('pre', { tabIndex: 0, 'aria-label': 'Prompt text' }, PROMPT));
}

const GAPS = [
  ['Approval gate', 'A human confirms an agent action before it runs.', 'RecommendedActionCard only reports a click. It is not a gate.'],
  ['Tool-call trace', 'Which tool the agent called, with inputs and result.', 'Timeline shows plain-language steps, not calls.'],
  ['Agent plan with progress', 'A plan the agent follows, and how far along it is.', 'Timeline and Stepper show ordered steps only.'],
  ['Human and agent handoff', 'Passing a conversation between a person and an agent.', 'None.'],
  ['Agent status and presence', 'Whether an agent is available, busy or offline.', 'PulseDot is a live indicator, not a presence model.'],
  ['Undo', 'Reverting something an agent did.', 'FeedbackBar has no undo.'],
  ['Confidence indicator', 'How sure the AI is.', 'GaugeRing is a bounded score, not confidence.'],
  ['Error and "agent could not" states', 'A failure or refusal in an AI surface.', 'EmptyState is for empty data, not failure.'],
];

function Gaps() {
  return h(Fragment, null,
    h('table', { className: 'agp-gaps' },
      h('caption', { className: 'sr-only', style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, 'Interaction states with no design yet'),
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Gap'), h('th', { scope: 'col' }, 'What is missing'), h('th', { scope: 'col' }, 'Nearest piece (do not stretch it)'))),
      h('tbody', null, GAPS.map(([a, b, c]) => h('tr', { key: a }, h('td', null, a), h('td', null, b), h('td', null, c))))),
    h('p', { className: 'agp-note' }, 'Also not in release 1: charts (the ramps are tokens only), a collapsed Sidebar rail, TopNav menus, and modal, tooltip, toast or form controls beyond AskBar. Use the real Lyra components for those.'),
    h('p', { className: 'agp-note' }, 'Open foundations questions: the 13px text outlier, the purple label value (#6149c1 against Lyra purple-500), and the dark values marked derived in tokens.css. Contrast was checked by eye, not measured, and the library is not audited by the Suite yet.'));
}

/* ------------------------------------------------------------------ */
/* page chrome                                                        */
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
    { label: 'Tools', href: './tools.html' }, { label: 'Marketplace', href: './marketplace.html' }, { label: 'Lynn', href: './lynn.html' },
    { label: 'Agentic', href: './agentic.html', active: true }, { label: 'Agentic Workspace', href: './agentic-workspace.html' } ] },
];

function ThemeBridge() {
  const { theme } = useLynnTheme();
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
    h(ThemeBridge, { key: 'tb' }),
    unlocked && h(Fragment, { key: 'chrome' },
      portal(h(Nav, { logoHref: './index.html', cta: h(Fragment, null, [h(ThemeToggle, { key: 'theme', showLabels: false }), h('a', { key: 'dl', className: 'nav-download', href: './downloads/NiCE-Designer-V11.6.zip', 'data-latest-link': '', download: '' }, 'Download')]) }), 'ag-nav-root'),
      portal(h(DocRail, { mode: 'pages', pages: railPages, groups: railGroups, activeHref: './' + PAGE, searchable: true, collapsed: railCollapsed, onToggle: setRail }), 'ag-docrail-root'),
      portal(h(Hero, {
        eyebrow: 'Design system · Live reference',
        heading: h(Fragment, null, 'Agentic: Lyra plus an ', h('span', { className: 'ag-hero-ai' }, 'AI layer')),
        subtitle: 'Lyra tokens and type, plus the surfaces an AI product needs: briefings, conversation, reasoning, sources and recommendations. Everything below is the real agentic-ui package running on this page.',
      }), 'ag-hero-root'),
      portal(h(Fragment, null,
        h(Section, { id: 'ag-position', label: 'Positioning', title: 'Lyra, with an AI layer on top', desc: 'Agentic is not a new visual language. Surfaces, text, borders, primary, status, type, spacing and radius are Lyra values taken by reference. The AI layer is the new part. Motion and live-state ideas come from Lynn.' },
          div({ className: 'agp-formula' },
            div(null, h('h3', null, 'Lyra'), h('p', null, 'Color, Inter type, 4px spacing, radius, borders. Imported by reference, so a page that already loads Lyra wins.')),
            h('span', { className: 'agp-op', 'aria-hidden': 'true' }, '+'),
            div(null, h('h3', null, 'AI layer'), h('p', null, 'Four accents, the AI gradient, an AI label, chart ramps, and components for briefings and conversation.')),
            h('span', { className: 'agp-op', 'aria-hidden': 'true' }, '='),
            div(null, h('h3', null, 'Agentic'), h('p', null, 'For product surfaces that are marketed and demoed, held to good UX. Not backported to existing Lyra pages.')))),
        h(Section, { id: 'ag-foundations', label: 'Foundations', title: 'Tokens, light and dark', desc: 'Light is the default. Add the class dark to any ancestor for dark. Values marked derived in tokens.css are Agentic choices, not yet confirmed by a designer.' }, h(Foundations)),
        h(Section, { id: 'ag-components', label: 'Components', title: 'Live and interactive', desc: 'Grouped as in the library. These are the built components, not screenshots. Every real component renders data-nds-source="agentic". Whole screens, in Agentic and in Lynn, are in the Agentic Workspace demo.' }, h(Components)),
        h(Section, { id: 'ag-prompt', label: 'Use it', title: 'Copy this prompt', desc: 'Paste it into Claude Design or Claude Code, then describe the screen. The package is in this site at agentic-ui/dist.' },
          h(PromptBox),
          div({ className: 'agp-links' }, h('a', { href: './agentic-workspace.html' }, 'Agentic Workspace demo'), h('a', { href: './agentic-ui/dist/agentic-ui.css' }, 'agentic-ui.css'), h('a', { href: './agentic-ui/dist/tokens.css' }, 'tokens.css'), h('a', { href: './agentic-ui/GAPS.md' }, 'GAPS.md'))),
        h(Section, { id: 'ag-gaps', label: 'Honest gaps', title: 'Not designed yet', desc: 'These have no design, so the library does not draw them. A look-alike is not an Agentic component.' }, h(Gaps))), 'ag-content-root'),
      portal(h(Footer, { columns: FOOTER_COLUMNS }), 'ag-footer-root')));
}

createRoot(document.getElementById('ag-app-root')).render(h(ThemeProvider, { defaultTheme: 'lynn' }, h(App)));
