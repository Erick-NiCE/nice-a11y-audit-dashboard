/**
 * Playground entries for the ai group. Same shape as GROUPS in registry.js;
 * wired once there.
 *
 * These import from `../dist/groups/ai.js` (this group's own build output) so
 * the previews work before the integrator re-exports the group from the
 * package root. The helpers are local: importing `opts` / `bool` from
 * registry.js would make a circular import.
 *
 * Every entry uses `Preview` where the demo holds its own state (streaming,
 * open, status). `el` still writes the copy-pasteable snippet.
 */
import { createElement as h, useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '../dist/index.js';
import {
  AgentError,
  AgentPlan,
  AgentStatus,
  AiBriefingCard,
  AiLabel,
  ApprovalGate,
  AskBar,
  AttentionFeed,
  AttentionItem,
  CitationChip,
  ConfidenceMeter,
  FeedbackBar,
  FollowUpChips,
  HandoffBanner,
  Message,
  ReasoningSection,
  RecommendedActionCard,
  SourceChips,
  StreamingText,
  SuggestionChip,
  ToolCallTrace,
  UndoBar,
} from '../dist/groups/ai.js';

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
const raw = (expr) => ({ __raw: true, expr, value: undefined });
const col = (...children) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12, width: '100%' } }, ...children);
const row = (...children) => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' } }, ...children);
const note = (text) => h('p', { style: { margin: 0, fontSize: 12, color: 'var(--lynn-color-text-secondary)' }, role: 'status' }, text);

/* ------------------------------------------------------------------ *
 * simulated streaming
 * ------------------------------------------------------------------ */

const ANSWER = `Handle time on **billing calls** rose *11%* this week. Three things drive it:

- Password resets now take two extra steps after the \`SSO\` change
- Refund requests above **$100** wait for a supervisor
- Callbacks are *not* scheduled, so agents re-explain the issue

A short script for the first two would recover most of the time. I would start there.`;

/** Feeds `text` a few characters at a time. Returns [text, streaming, replay, stop]. */
function useFakeStream(full, speed = 22, auto = true) {
  const [n, setN] = useState(auto ? 0 : full.length);
  const [running, setRunning] = useState(auto);
  const timer = useRef(null);

  const stop = useCallback(() => {
    clearInterval(timer.current);
    setRunning(false);
  }, []);

  const start = useCallback(
    (nextFull) => {
      const target = typeof nextFull === 'string' ? nextFull : full;
      clearInterval(timer.current);
      setN(0);
      setRunning(true);
      timer.current = setInterval(() => {
        setN((prev) => {
          const next = prev + 1 + Math.floor(Math.random() * 3);
          if (next >= target.length) {
            clearInterval(timer.current);
            setRunning(false);
            return target.length;
          }
          return next;
        });
      }, speed);
    },
    [full, speed]
  );

  useEffect(() => {
    if (auto) start();
    return () => clearInterval(timer.current);
  }, [auto, start]);

  return [full.slice(0, n), running, start, stop];
}

function StreamingTextPreview(state) {
  const [text, streaming, replay] = useFakeStream(ANSWER);
  return col(
    h(StreamingText, { text, streaming, animated: on(state.animated) }),
    row(h(Button, { variant: 'secondary', onClick: () => replay(), disabled: streaming }, 'Replay'))
  );
}

/* ------------------------------------------------------------------ *
 * previews
 * ------------------------------------------------------------------ */

function AskBarPreview(state) {
  const [value, setValue] = useState('');
  const [scope, setScope] = useState('all');
  const [log, setLog] = useState('');
  const [streaming, setStreaming] = useState(on(state.streaming));
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const submit = (text) => {
    setLog(`Asked "${text}" in ${scope}`);
    setValue('');
    setStreaming(true);
    timer.current = setTimeout(() => setStreaming(false), 2400);
  };
  return col(
    h(AskBar, {
      value,
      onChange: setValue,
      onSubmit: submit,
      onStop: () => {
        clearTimeout(timer.current);
        setStreaming(false);
        setLog('Stopped');
      },
      streaming,
      scopes: on(state.scopes)
        ? [
            { id: 'all', label: 'All conversations' },
            { id: 'voice', label: 'Voice only' },
            { id: 'chat', label: 'Chat only' },
          ]
        : undefined,
      scope,
      onScopeChange: setScope,
      placeholder: 'Ask anything about your contact center',
    }),
    note(log || 'Type, then press Enter. Shift+Enter adds a line.')
  );
}

function ReasoningPreview(state) {
  return h(
    ReasoningSection,
    { streaming: on(state.streaming), defaultOpen: on(state.defaultOpen) },
    'Checked the last 30 days of billing conversations, grouped by intent, then compared handle time against the previous period.'
  );
}

function FeedbackPreview() {
  const [rating, setRating] = useState(null);
  return h(FeedbackBar, { rating, onRate: (r) => setRating((p) => (p === r ? null : r)), onRetry: () => {}, onCopy: () => {} });
}

function ChipPreview() {
  const [last, setLast] = useState('');
  return col(
    row(
      h(SuggestionChip, { onClick: () => setLast('Why did handle time rise?') }, 'Why did handle time rise?'),
      h(SuggestionChip, { onClick: () => setLast('Which queues are affected?') }, 'Which queues are affected?')
    ),
    note(last ? `Asked: ${last}` : 'Pick one.')
  );
}

function FollowUpPreview() {
  const [last, setLast] = useState('');
  return col(
    h(FollowUpChips, {
      suggestions: ['Show the top three drivers', 'Compare with last quarter', 'Draft the script'],
      onSelect: setLast,
    }),
    note(last ? `Asked: ${last}` : 'Pick one.')
  );
}

function CitationPreview() {
  const [open, setOpen] = useState(false);
  return col(
    h(
      'p',
      { style: { margin: 0, fontSize: 15, lineHeight: 1.65 } },
      'Handle time on billing calls rose 11% this week',
      h(CitationChip, { count: 42, noun: 'conversations', onClick: () => setOpen((o) => !o) }),
      '.'
    ),
    note(open ? 'Opened 42 conversations' : 'Select the chip to open the evidence.')
  );
}

const ATTN = [
  { id: 1, category: 'signal', text: 'Abandon rate on Billing voice is up 4 points since 9am.', action: 'Investigate' },
  { id: 2, category: 'automate', text: 'Password-reset calls are 18% of volume and follow one script.', action: 'Review' },
  { id: 3, category: 'improve', text: 'Three agents repeat the same greeting error.', action: 'Coach' },
  { id: 4, category: 'knowledge', text: 'No article covers the new SSO flow.', action: 'Draft' },
];

function AttentionPreview(state) {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(ATTN);
  const shown = items.filter((i) => filter === 'all' || i.category === filter);
  const filters = [
    { id: 'all', label: 'All', count: items.length },
    ...['signal', 'automate', 'improve', 'knowledge'].map((c) => ({
      id: c,
      label: titleize(c),
      count: items.filter((i) => i.category === c).length,
    })),
  ];
  return col(
    h(
      AttentionFeed,
      { title: 'Needs your attention', filters, activeFilter: filter, onFilterChange: setFilter },
      shown.map((i, idx) =>
        h(
          AttentionItem,
          {
            key: i.id,
            category: i.category,
            actionLabel: i.action,
            reveal: on(state.reveal),
            index: idx,
            onAction: () => setItems((p) => p.filter((x) => x.id !== i.id)),
          },
          i.text
        )
      )
    ),
    note('Press an action to resolve a row.')
  );
}

function BriefingPreview(state) {
  const full = 'Handle time is **up 11%** on billing voice, driven by the `SSO` change. Two fixes cover most of it.';
  const [refreshing, setRefreshing] = useState(on(state.refreshing));
  const [text, streaming, replay] = useFakeStream(full, 20, false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const refresh = () => {
    setRefreshing(true);
    replay();
    timer.current = setTimeout(() => setRefreshing(false), 2200);
  };
  return h(AiBriefingCard, {
    narrative: h(StreamingText, { text, streaming }),
    stats: [
      { label: 'avg handle time', value: '6m 12s' },
      { label: 'abandon rate', value: '4.1%', tone: 'critical' },
      { label: 'CSAT', value: '92%', tone: 'success' },
    ],
    actions: [
      {
        title: 'Automate password-reset calls',
        body: 'They follow one script and make up 18% of volume.',
        value: 'Save 4.2 hrs/week',
        actionLabel: 'Review plan',
        onAction: () => {},
      },
    ],
    sourcesNote: 'Based on 1,284 conversations, last 7 days.',
    onRefresh: refresh,
    refreshing,
    defaultCollapsed: on(state.collapsed),
  });
}

function ConversationPreview() {
  const [turns, setTurns] = useState([{ q: 'Why did handle time rise on billing calls?' }]);
  const [value, setValue] = useState('');
  const [rating, setRating] = useState(null);
  const [text, streaming, replay, stop] = useFakeStream(ANSWER, 24, true);
  const ask = (q) => {
    setTurns((p) => [...p, { q }]);
    setValue('');
    setRating(null);
    replay();
  };
  return col(
    turns.map((t, i) => {
      const last = i === turns.length - 1;
      return h(
        'div',
        { key: i, style: { display: 'flex', flexDirection: 'column', gap: 16 } },
        h(Message, { role: 'user' }, t.q),
        last
          ? h(
              Message,
              { role: 'assistant', streaming },
              h(ReasoningSection, { streaming }, 'Grouped 1,284 billing conversations by intent and compared handle time with the previous week.'),
              h(StreamingText, { text, streaming }),
              !streaming
                ? h(SourceChips, {
                    sources: [
                      { id: 'c', label: 'Conversations' },
                      { id: 'q', label: 'QA scores' },
                    ],
                    timeRange: 'Last 7 days',
                    onSeeMore: () => {},
                  })
                : null,
              !streaming
                ? h(FeedbackBar, { rating, onRate: (r) => setRating((p) => (p === r ? null : r)), onRetry: () => replay(), onCopy: () => {} })
                : null,
              !streaming ? h(FollowUpChips, { suggestions: ['Show the top three drivers', 'Draft the script'], onSelect: ask }) : null
            )
          : h(Message, { role: 'assistant' }, h(StreamingText, { text: ANSWER }))
      );
    }),
    h(AskBar, {
      value,
      onChange: setValue,
      onSubmit: ask,
      onStop: stop,
      streaming,
      scopes: [
        { id: 'all', label: 'All conversations' },
        { id: 'voice', label: 'Voice only' },
      ],
      scope: 'all',
      onScopeChange: () => {},
    })
  );
}

/* ---------- gap designs ---------- */

function ApprovalPreview(state) {
  const [status, setStatus] = useState(state.status || 'pending');
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  return col(
    h(ApprovalGate, {
      title: 'Refund $42.00 to Dana Lee?',
      description: 'The agent will refund the last invoice to the original card and close the ticket.',
      risk: state.risk,
      status,
      busy,
      details: [
        { label: 'Action', value: 'billing.refund' },
        { label: 'Amount', value: '$42.00' },
        { label: 'Customer', value: 'Dana Lee' },
      ],
      onApprove: () => {
        setBusy(true);
        timer.current = setTimeout(() => {
          setBusy(false);
          setStatus('approved');
        }, 1200);
      },
      onReject: () => setStatus('rejected'),
    }),
    status !== 'pending' ? row(h(Button, { variant: 'secondary', onClick: () => setStatus('pending') }, 'Reset demo')) : null
  );
}

const CALLS = [
  { id: 't1', name: 'search_conversations', status: 'success', durationMs: 840, input: { query: 'billing handle time', range: '7d' }, output: { matches: 1284 } },
  { id: 't2', name: 'get_qa_scores', status: 'error', durationMs: 5000, input: { queue: 'billing' }, output: 'Timeout: QA service did not respond in 5s' },
  { id: 't3', name: 'summarize_drivers', status: 'running', input: { top: 3 } },
];

function PlanPreview() {
  const [i, setI] = useState(1);
  const steps = ['Find billing conversations', 'Group by intent', 'Compare with last week', 'Draft the script'].map((t, idx) => ({
    id: String(idx),
    title: t,
    detail: idx === 0 ? '1,284 matched' : undefined,
    status: i > 3 ? 'done' : idx < i ? 'done' : idx === i ? (i === 3 ? 'failed' : 'active') : 'pending',
  }));
  return col(
    h(AgentPlan, { steps }),
    row(
      h(Button, { variant: 'secondary', onClick: () => setI((p) => Math.min(p + 1, 4)), disabled: i > 3 }, 'Advance'),
      h(Button, { variant: 'secondary', onClick: () => setI(0) }, 'Restart')
    )
  );
}

function UndoPreview() {
  const [shown, setShown] = useState(true);
  const [msg, setMsg] = useState('');
  return col(
    shown
      ? h(UndoBar, {
          message: 'Moved 12 conversations to Archive',
          duration: 8000,
          onUndo: () => {
            setShown(false);
            setMsg('Undone. 12 conversations are back.');
          },
          onDismiss: () => setShown(false),
          onExpire: () => setMsg('Window closed. The move stands.'),
        })
      : null,
    note(msg),
    !shown
      ? row(
          h(
            Button,
            {
              variant: 'secondary',
              onClick: () => {
                setShown(true);
                setMsg('');
              },
            },
            'Run it again'
          )
        )
      : null
  );
}

const AGENT_ERR = {
  failed: ['The agent could not finish this', 'It stopped after 2 of 4 steps. Nothing was changed.'],
  refused: ['The agent will not do this', 'Deleting customer records needs a person. Ask a supervisor.'],
  blocked: ['The agent does not have access', 'It needs read access to QA scores. Ask an admin to grant it.'],
  timeout: ['This took too long', 'The QA service did not respond. Try again in a moment.'],
};

/* ------------------------------------------------------------------ *
 * the registry
 * ------------------------------------------------------------------ */

export const GROUPS_AI = [
  {
    id: 'ai',
    label: 'AI and conversation',
    entries: [
      {
        id: 'ai-label',
        name: 'AiLabel',
        description: 'The sparkle and caps label that marks AI-generated content. Covers Agentic AiLabel.',
        usage: 'put it before every AI-generated card, message and recommendation; pass `shimmer` while content is still being produced.',
        dont: 'use it on content a person wrote, or drop it to save space.',
        groups: [bool('Shimmer', 'shimmer', 'Static', 'Working')],
        defaults: { shimmer: 'off' },
        el: (s) => ({ t: 'AiLabel', p: { shimmer: on(s.shimmer) || undefined }, c: 'AI briefing' }),
        Preview: (s) => h(AiLabel, { shimmer: on(s.shimmer) }, 'AI briefing'),
      },
      {
        id: 'streaming-text',
        name: 'StreamingText',
        description: 'Streamed markdown with a caret. Bold, italic, code, lists and links render properly, including a half-arrived marker. Covers Agentic StreamingText.',
        usage: 'feed it the growing string and flip `streaming` off on the last token; it is a polite live region while streaming.',
        dont: 'pass HTML, expect tables or images, or leave `streaming` on after the last token.',
        groups: [bool('Animation', 'animated', 'Still', 'Animated')],
        defaults: { animated: 'on' },
        block: true,
        reactImports: ['useState'],
        hook: "const [text, setText] = useState('');\nconst [streaming, setStreaming] = useState(true);",
        el: (s) => ({ t: 'StreamingText', p: { text: raw('text'), streaming: raw('streaming'), animated: on(s.animated) ? undefined : false } }),
        Preview: StreamingTextPreview,
      },
      {
        id: 'suggestion-chip',
        name: 'SuggestionChip',
        description: 'A pill that suggests a question to ask. Covers Agentic SuggestionChip.',
        usage: 'write the text as the person would ask it: the chip sends it unchanged.',
        dont: 'use it for navigation or for an action that changes data.',
        el: () => ({ t: 'SuggestionChip', p: {}, c: 'Why did handle time rise?' }),
        Preview: ChipPreview,
      },
      {
        id: 'follow-up-chips',
        name: 'FollowUpChips',
        description: 'Follow-up questions offered after an answer. Covers Agentic FollowUpChips.',
        usage: 'two or three, shown once the answer has finished streaming.',
        dont: 'offer more than four, or use them for actions that change data.',
        el: () => ({ t: 'FollowUpChips', p: { suggestions: ['Show the top three drivers', 'Compare with last quarter'], onSelect: raw('ask') } }),
        Preview: FollowUpPreview,
      },
      {
        id: 'ask-bar',
        name: 'AskBar',
        description: 'Auto-growing textarea, optional scope selector, send that becomes stop. Covers Agentic AskBar.',
        usage: 'Enter sends, Shift+Enter adds a line, Escape stops a stream. Controlled or uncontrolled.',
        dont: 'submit while `streaming` (the bar blocks it) or enable send on empty text.',
        groups: [bool('Scope selector', 'scopes', 'Hidden', 'Shown'), bool('Starts streaming', 'streaming', 'Idle', 'Streaming')],
        defaults: { scopes: 'on', streaming: 'off' },
        block: true,
        reactImports: ['useState'],
        hook: "const [value, setValue] = useState('');",
        el: (s) => ({
          t: 'AskBar',
          p: {
            value: raw('value'),
            onChange: raw('setValue'),
            onSubmit: raw('send'),
            streaming: on(s.streaming) || undefined,
            scopes: on(s.scopes) ? [{ id: 'all', label: 'All conversations' }] : undefined,
          },
        }),
        Preview: AskBarPreview,
      },
      {
        id: 'message',
        name: 'Message',
        description: 'One turn in a conversation: a user bubble or a labeled assistant response. Covers Agentic Message.',
        usage: 'compose the assistant body from ReasoningSection, StreamingText, SourceChips and FeedbackBar.',
        dont: 'render an assistant turn without its label, or style a user turn as the assistant.',
        groups: [{ label: 'Role', prop: 'role', options: opts('user', 'assistant') }, bool('Streaming', 'streaming', 'Done', 'Streaming')],
        defaults: { role: 'assistant', streaming: 'off' },
        block: true,
        el: (s) => ({
          t: 'Message',
          p: { role: s.role, streaming: on(s.streaming) || undefined },
          c: s.role === 'user' ? 'Why did handle time rise?' : 'Billing calls rose 11% this week.',
        }),
        Preview: (s) =>
          h(
            Message,
            { role: s.role, streaming: on(s.streaming) },
            s.role === 'user' ? 'Why did handle time rise on billing calls?' : 'Billing handle time rose 11% this week, mostly from the SSO change.'
          ),
      },
      {
        id: 'reasoning-section',
        name: 'ReasoningSection',
        description: 'A collapsible "how I got this" section; the heading shimmers while the model reasons. Covers Agentic ReasoningSection.',
        usage: 'opens itself while streaming and collapses after; a choice the person made sticks. The toggle is never disabled.',
        dont: 'present reasoning as verified fact, or render it with no way to expand.',
        groups: [bool('Streaming', 'streaming', 'Done', 'Streaming'), bool('Open when done', 'defaultOpen', 'Closed', 'Open')],
        defaults: { streaming: 'off', defaultOpen: 'off' },
        block: true,
        el: (s) => ({
          t: 'ReasoningSection',
          p: { streaming: on(s.streaming) || undefined, defaultOpen: on(s.defaultOpen) || undefined },
          c: 'Compared handle time against last week.',
        }),
        Preview: ReasoningPreview,
      },
      {
        id: 'citation-chip',
        name: 'CitationChip',
        description: 'An inline chip with a count that marks the evidence behind a sentence. Covers Agentic CitationChip.',
        usage: 'place it right after the claim it supports and give it `onClick` to open the evidence.',
        dont: 'use it for decoration, or leave `onClick` unset when evidence exists.',
        block: true,
        el: () => ({ t: 'CitationChip', p: { count: 42, noun: 'conversations' } }),
        Preview: CitationPreview,
      },
      {
        id: 'source-chips',
        name: 'SourceChips',
        description: 'The provenance row under an answer: datasets, time range, see more. Covers Agentic SourceChips.',
        usage: 'under every answer that makes a claim about data; list only what was used.',
        dont: 'pad it with sources the answer did not use.',
        block: true,
        el: () => ({
          t: 'SourceChips',
          p: {
            sources: [
              { id: 'c', label: 'Conversations' },
              { id: 'q', label: 'QA scores' },
            ],
            timeRange: 'Last 30 days',
          },
        }),
        Preview: () =>
          h(SourceChips, {
            sources: [
              { id: 'c', label: 'Conversations' },
              { id: 'q', label: 'QA scores' },
            ],
            timeRange: 'Last 30 days',
            onSeeMore: () => {},
          }),
      },
      {
        id: 'feedback-bar',
        name: 'FeedbackBar',
        description: 'Copy, retry and thumbs under an answer. Covers Agentic FeedbackBar.',
        usage: 'show it after the answer finishes; keep `rating` in your state.',
        dont: 'show it while streaming, or use it for undo (that is UndoBar).',
        el: () => ({ t: 'FeedbackBar', p: { rating: 'up' } }),
        Preview: FeedbackPreview,
      },
      {
        id: 'recommended-action-card',
        name: 'RecommendedActionCard',
        description: 'A recommendation with its value chip and one primary action. Covers Agentic RecommendedActionCard.',
        usage: 'inside AiBriefingCard or on its own; route a data-changing action through ApprovalGate.',
        dont: 'perform the action by itself: it only reports `onAction`.',
        block: true,
        el: () => ({
          t: 'RecommendedActionCard',
          p: { title: 'Automate password-reset calls', body: 'They follow one script and make up 18% of volume.', value: 'Save 4.2 hrs/week', actionLabel: 'Review plan' },
        }),
        Preview: () =>
          h(RecommendedActionCard, {
            title: 'Automate password-reset calls',
            body: 'They follow one script and make up 18% of volume.',
            value: 'Save 4.2 hrs/week',
            actionLabel: 'Review plan',
            onAction: () => {},
          }),
      },
      {
        id: 'ai-briefing-card',
        name: 'AiBriefingCard',
        description: 'Label, narrative, stat chips and recommended actions on the AI gradient. Covers Agentic AiBriefingCard.',
        usage: 'top of Home, Opportunities and Analyze; always fill `sourcesNote`.',
        dont: 'use the gradient surface on generic cards.',
        groups: [bool('Refreshing', 'refreshing', 'Idle', 'Refreshing'), bool('Start collapsed', 'collapsed', 'Open', 'Collapsed')],
        defaults: { refreshing: 'off', collapsed: 'off' },
        block: true,
        el: (s) => ({
          t: 'AiBriefingCard',
          p: {
            narrative: 'Handle time is up 11% on billing voice.',
            sourcesNote: 'Based on 1,284 conversations, last 7 days.',
            refreshing: on(s.refreshing) || undefined,
            defaultCollapsed: on(s.collapsed) || undefined,
          },
        }),
        Preview: BriefingPreview,
      },
      {
        id: 'attention-feed',
        name: 'AttentionFeed and AttentionItem',
        description: 'A heading, count filter chips and rows of category, sentence and one action. Covers Agentic AttentionFeed and AttentionItem.',
        usage: 'filter the children yourself by `activeFilter`; set `reveal` on rows that arrive after load.',
        dont: 'put anything but AttentionItem in the list, or add a second action per row.',
        groups: [bool('Reveal rows', 'reveal', 'Off', 'On')],
        defaults: { reveal: 'off' },
        block: true,
        el: () => ({
          t: 'AttentionFeed',
          p: { title: 'Needs your attention', filters: [{ id: 'all', label: 'All', count: 4 }], activeFilter: 'all' },
          c: { t: 'AttentionItem', p: { category: 'signal', actionLabel: 'Investigate' }, c: 'Abandon rate on Billing voice is up 4 points.' },
        }),
        Preview: AttentionPreview,
      },
      {
        id: 'ai-conversation',
        name: 'Conversation (composition)',
        description: 'Message, ReasoningSection, StreamingText, SourceChips, FeedbackBar, FollowUpChips and AskBar together, with a simulated stream.',
        usage: 'the reference order for an assistant turn: reasoning, answer, sources, feedback, follow-ups.',
        block: true,
        el: () => ({ t: 'Message', p: { role: 'assistant' }, c: { t: 'StreamingText', p: { text: 'Billing handle time rose 11% this week.' } } }),
        Preview: ConversationPreview,
      },
    ],
  },
  {
    id: 'ai-agent-states',
    label: 'Agent states (Lynn-designed, not yet validated)',
    entries: [
      {
        id: 'approval-gate',
        name: 'ApprovalGate',
        description: 'A person confirms an agent action before it runs. Fills the Agentic "approval gate" gap. Lynn-designed, not yet validated against product designs.',
        usage: 'show the real parameters in `details`, set `risk` honestly and keep `status` in your state.',
        dont: 'auto-approve on a timer, or hide the parameters behind a summary.',
        groups: [
          { label: 'Risk', prop: 'risk', options: opts('low', 'medium', 'high') },
          { label: 'Status', prop: 'status', options: opts('pending', 'approved', 'rejected') },
        ],
        defaults: { risk: 'medium', status: 'pending' },
        block: true,
        el: (s) => ({
          t: 'ApprovalGate',
          p: { title: 'Refund $42.00 to Dana Lee?', risk: s.risk, status: s.status, details: [{ label: 'Amount', value: '$42.00' }] },
        }),
        Preview: ApprovalPreview,
      },
      {
        id: 'tool-call-trace',
        name: 'ToolCallTrace',
        description: 'Which tools the agent called, with inputs, results and timing. Fills the Agentic "tool-call trace" gap. Lynn-designed, not yet validated.',
        usage: 'collapsed by default except failures (`defaultOpenIds`); pass the real input and output.',
        dont: 'invent inputs, or hide a failed call.',
        block: true,
        el: () => ({
          t: 'ToolCallTrace',
          p: { calls: [{ id: 't1', name: 'search_conversations', status: 'success', durationMs: 840 }], defaultOpenIds: ['t2'] },
        }),
        Preview: () => h(ToolCallTrace, { calls: CALLS, defaultOpenIds: ['t2'] }),
      },
      {
        id: 'agent-plan',
        name: 'AgentPlan',
        description: 'The plan an agent follows, with progress and per-step status. Fills the Agentic "plan with progress" gap. Lynn-designed, not yet validated.',
        usage: 'update each step `status` as the agent goes; titles are short actions.',
        dont: 'reorder steps while the agent runs, or use it as a static how-to (use Stepper).',
        block: true,
        el: () => ({
          t: 'AgentPlan',
          p: {
            steps: [
              { id: '1', title: 'Find billing conversations', status: 'done' },
              { id: '2', title: 'Group by intent', status: 'active' },
            ],
          },
        }),
        Preview: PlanPreview,
      },
      {
        id: 'handoff-banner',
        name: 'HandoffBanner',
        description: 'Passing a conversation between an agent and a person. Fills the Agentic "handoff" gap. Lynn-designed, not yet validated.',
        usage: 'move `status` from requested to waiting to connected from your own state.',
        dont: 'hand off silently, or use it for a plain notification (use Alert).',
        groups: [
          { label: 'Direction', prop: 'direction', options: opts('agent-to-human', 'human-to-agent') },
          { label: 'Status', prop: 'status', options: opts('requested', 'waiting', 'connected') },
        ],
        defaults: { direction: 'agent-to-human', status: 'requested' },
        block: true,
        el: (s) => ({
          t: 'HandoffBanner',
          p: { direction: s.direction, status: s.status, personName: 'Priya Shah', reason: 'The customer asked for a person.', actionLabel: 'Hand off now' },
        }),
        Preview: (s) =>
          h(HandoffBanner, {
            direction: s.direction,
            status: s.status,
            personName: 'Priya Shah',
            reason: s.direction === 'agent-to-human' ? 'The customer asked for a person.' : 'The issue is resolved.',
            actionLabel: 'Hand off now',
            onAction: () => {},
            onCancel: () => {},
          }),
      },
      {
        id: 'agent-status',
        name: 'AgentStatus',
        description: 'Whether an agent is available, working or offline. Fills the Agentic "status and presence" gap. Lynn-designed, not yet validated.',
        usage: 'next to an agent name; pass `task` while working.',
        dont: 'use it for people, or show working with no task.',
        groups: [{ label: 'Status', prop: 'status', options: opts('available', 'busy', 'offline') }],
        defaults: { status: 'busy' },
        el: (s) => ({
          t: 'AgentStatus',
          p: { status: s.status, name: 'Scheduling agent', task: s.status === 'busy' ? 'Reviewing 12 conversations' : undefined },
        }),
        Preview: (s) => h(AgentStatus, { status: s.status, name: 'Scheduling agent', task: 'Reviewing 12 conversations' }),
      },
      {
        id: 'confidence-meter',
        name: 'ConfidenceMeter',
        description: 'How sure the AI is, as a word plus a bar or ring. Fills the Agentic "confidence" gap. Lynn-designed, not yet validated.',
        usage: 'next to an answer, with `basis` saying what the score rests on.',
        dont: 'show a precise percentage as if calibrated when it is not.',
        groups: [
          { label: 'Value', prop: 'value', options: opts('0.25', '0.62', '0.91') },
          { label: 'Variant', prop: 'variant', options: opts('bar', 'ring') },
        ],
        defaults: { value: '0.62', variant: 'bar' },
        el: (s) => ({ t: 'ConfidenceMeter', p: { value: Number(s.value), variant: s.variant, basis: 'Based on 3 matching cases' } }),
        Preview: (s) => h(ConfidenceMeter, { value: Number(s.value), variant: s.variant, basis: 'Based on 3 matching cases' }),
      },
      {
        id: 'undo-bar',
        name: 'UndoBar',
        description: 'Reverts something an agent just did, with a pausing countdown. Fills the Agentic "undo" gap. Lynn-designed, not yet validated.',
        usage: 'wire `onUndo` to a real revert; unmount from `onDismiss` and `onExpire`.',
        dont: 'use it for a hard-to-reverse action (use ApprovalGate).',
        block: true,
        el: () => ({ t: 'UndoBar', p: { message: 'Moved 12 conversations to Archive', duration: 8000 } }),
        Preview: UndoPreview,
      },
      {
        id: 'agent-error',
        name: 'AgentError',
        description: 'A failure or refusal in an AI surface. Fills the Agentic "error and could not" gap. Lynn-designed, not yet validated.',
        usage: 'retry for failed and timeout; a route to a person for refused and blocked.',
        dont: 'show a raw stack trace as the message, or offer retry on a refusal.',
        groups: [{ label: 'Kind', prop: 'kind', options: opts('failed', 'refused', 'blocked', 'timeout') }],
        defaults: { kind: 'failed' },
        block: true,
        el: (s) => ({ t: 'AgentError', p: { kind: s.kind, retryLabel: 'Try again' }, c: AGENT_ERR[s.kind][1] }),
        Preview: (s) =>
          h(
            AgentError,
            {
              kind: s.kind,
              title: AGENT_ERR[s.kind][0],
              details: 'request_id: 7f3a-91c2\nstatus: 504 upstream timeout',
              retryLabel: 'Try again',
              onRetry: () => {},
              secondaryLabel: 'Contact support',
              onSecondary: () => {},
            },
            AGENT_ERR[s.kind][1]
          ),
      },
    ],
  },
];
