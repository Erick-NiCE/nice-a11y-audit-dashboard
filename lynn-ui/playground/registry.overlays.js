/**
 * Playground entries for the overlays group. Same shape as GROUPS in
 * registry.js; wired once there.
 *
 * Every entry here uses `Preview` (these need state: open flags, focus
 * return) and an `el` descriptor that only writes the snippet. Helpers are
 * redefined locally because registry.js imports this file, so importing back
 * from it would be a circular read of values that do not exist yet.
 */
import { createElement as h, useState } from 'react';

import {
  ActionBar,
  Badge,
  Button,
  Divider,
  EmptyState,
  InfoOverlay,
  InlineNotice,
  Link,
  Menu,
  Modal,
  PageHeader,
  Panel,
  Popover,
  SidePanel,
  TextField,
  Wizard,
  IconBolt,
  IconLock,
} from '../dist/index.js';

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

const LOREM =
  'Changes apply to every queue that uses this routing rule. People already in a conversation are not moved.';

/* ------------------------------------------------------------------ *
 * Modal
 * ------------------------------------------------------------------ */

function ModalPreview(s) {
  const [open, setOpen] = useState(false);
  const [nested, setNested] = useState(false);
  const [name, setName] = useState('');
  const destructive = s.tone === 'danger';
  return h(
    'div',
    null,
    h(Button, { onClick: () => setOpen(true), magnetic: false }, 'Open modal'),
    h(
      Modal,
      {
        open,
        onClose: () => setOpen(false),
        title: destructive ? 'Delete routing rule?' : 'Edit routing rule',
        description: destructive ? 'This cannot be undone.' : 'Rules run top to bottom.',
        size: s.size,
        tone: s.tone,
        confirmLabel: destructive ? 'Delete' : 'Save',
        onConfirm: () => setOpen(false),
        closeOnEscape: on(s.escape),
        closeOnOutsideClick: on(s.outside),
      },
      destructive
        ? LOREM
        : h(
            'div',
            { style: { display: 'grid', gap: 12 } },
            h(TextField, { label: 'Rule name', value: name, onChange: setName }),
            h('p', { style: { margin: 0 } }, LOREM),
            h(Button, { variant: 'secondary', magnetic: false, onClick: () => setNested(true) }, 'Open another')
          )
    ),
    h(
      Modal,
      {
        open: nested,
        onClose: () => setNested(false),
        title: 'Stacked dialog',
        size: 'sm',
        confirmLabel: 'Got it',
        cancelLabel: '',
        onConfirm: () => setNested(false),
      },
      'Escape closes only this one. Focus returns to the button that opened it.'
    )
  );
}

/* ------------------------------------------------------------------ *
 * SidePanel
 * ------------------------------------------------------------------ */

function SidePanelPreview(s) {
  const [open, setOpen] = useState(false);
  const inline = s.mode === 'inline';
  const panel = h(
    SidePanel,
    {
      open,
      onClose: () => setOpen(false),
      title: 'Queue details',
      description: 'Support, Tier 1',
      side: s.side,
      size: s.size,
      mode: s.mode,
      resizable: on(s.resizable),
      footer: h(
        'div',
        { style: { display: 'contents' } },
        h(Button, { variant: 'secondary', magnetic: false, onClick: () => setOpen(false) }, 'Close')
      ),
    },
    h('p', { style: { margin: 0 } }, LOREM)
  );
  const trigger = h(Button, { onClick: () => setOpen(true), magnetic: false }, open ? 'Panel open' : 'Open panel');
  if (!inline) return h('div', null, trigger, panel);
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: s.side === 'left' ? 'row-reverse' : 'row',
        width: '100%',
        minHeight: 320,
        border: '1px solid var(--lynn-color-border)',
        borderRadius: 12,
        overflow: 'hidden',
      },
    },
    h(
      'div',
      { style: { flex: 1, padding: 24, display: 'grid', alignContent: 'start', gap: 12 } },
      h('p', { style: { margin: 0, color: 'var(--lynn-color-text-secondary)' } }, 'The page stays usable beside an inline panel.'),
      h('div', null, trigger)
    ),
    panel
  );
}

/* ------------------------------------------------------------------ *
 * Popover
 * ------------------------------------------------------------------ */

function PopoverPreview(s) {
  return h(
    Popover,
    {
      placement: s.placement,
      trigger: s.trigger,
      arrow: on(s.arrow),
      title: 'Routing rule',
      content: h(
        'div',
        { style: { display: 'grid', gap: 10 } },
        h('p', { style: { margin: 0 } }, 'Rules run top to bottom and stop at the first match.'),
        h(Link, { href: '#popover', variant: 'standalone' }, 'Read the guide')
      ),
    },
    h(Button, { variant: 'secondary', magnetic: false }, s.trigger === 'hover' ? 'Hover me' : 'About rules')
  );
}

/* ------------------------------------------------------------------ *
 * Menu
 * ------------------------------------------------------------------ */

function MenuPreview(s) {
  const [view, setView] = useState('list');
  const [last, setLast] = useState('Nothing selected');
  const items = [
    { id: 'edit', label: 'Edit', shortcut: 'E', icon: h(IconBolt, { size: 14 }) },
    { id: 'dup', label: 'Duplicate', shortcut: 'D' },
    { id: 'share', label: 'Share', items: [
      { id: 'share-link', label: 'Copy link' },
      { id: 'share-mail', label: 'Email' },
      { id: 'share-more', label: 'More', items: [{ id: 'share-slack', label: 'Slack' }, { id: 'share-teams', label: 'Teams' }] },
    ] },
    { type: 'separator' },
    { type: 'label', label: 'View' },
    { id: 'v-list', type: 'radio', label: 'List', checked: view === 'list', onSelect: () => setView('list') },
    { id: 'v-grid', type: 'radio', label: 'Grid', checked: view === 'grid', onSelect: () => setView('grid') },
    { type: 'separator' },
    { id: 'archive', label: 'Archive', disabled: true },
    { id: 'delete', label: 'Delete', danger: true },
  ];
  const simple = [
    { id: 'edit', label: 'Edit', shortcut: 'E' },
    { id: 'dup', label: 'Duplicate', shortcut: 'D' },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', danger: true },
  ];
  return h(
    'div',
    { style: { display: 'grid', gap: 12, justifyItems: 'center' } },
    h(
      Menu,
      {
        items: s.shape === 'nested' ? items : simple,
        placement: s.placement,
        onSelect: (id) => setLast(`Selected: ${id}`),
      },
      h(Button, { variant: 'secondary', magnetic: false }, 'Actions')
    ),
    h('span', { 'aria-live': 'polite', style: { fontSize: 12, color: 'var(--lynn-color-text-secondary)' } }, last)
  );
}

/* ------------------------------------------------------------------ *
 * InfoOverlay, EmptyState, InlineNotice
 * ------------------------------------------------------------------ */

function InfoOverlayPreview(s) {
  const action =
    s.state === 'error'
      ? h(Button, { variant: 'secondary', magnetic: false }, 'Try again')
      : s.state === 'no-results'
        ? h(Button, { variant: 'secondary', magnetic: false }, 'Clear filters')
        : null;
  return h(
    'div',
    {
      style: {
        position: 'relative',
        width: '100%',
        minHeight: 260,
        border: '1px solid var(--lynn-color-border)',
        borderRadius: 12,
        background: 'var(--lynn-color-surface)',
        padding: 16,
      },
    },
    h(
      'div',
      { 'aria-hidden': 'true', style: { display: 'grid', gap: 10, opacity: 0.6 } },
      ...[0, 1, 2, 3].map((i) =>
        h('div', { key: i, style: { height: 14, borderRadius: 6, background: 'var(--lynn-color-border)', width: `${90 - i * 12}%` } })
      )
    ),
    h(InfoOverlay, { state: s.state }, action)
  );
}

function EmptyPreview(s) {
  const cfg = {
    neutral: { title: 'No queues match these filters', description: 'Clear a filter to see more, or add a queue to start tracking it.', action: 'Clear filters', variant: 'secondary' },
    info: { title: 'Create your first routing rule', description: 'Rules send each conversation to the right queue.', action: 'Create rule', variant: 'primary' },
    danger: { title: 'Could not load queues', description: 'Check your connection and try again.', action: 'Try again', variant: 'secondary' },
  }[s.tone];
  return h(
    EmptyState,
    {
      title: cfg.title,
      description: cfg.description,
      tone: s.tone,
      size: s.size,
      role: s.tone === 'danger' ? 'alert' : 'status',
      icon: h(IconLock, { size: s.size === 'lg' ? 28 : 22 }),
    },
    on(s.action) ? h(Button, { variant: cfg.variant, magnetic: false }, cfg.action) : null
  );
}

function NoticePreview(s) {
  const [shown, setShown] = useState(true);
  const titles = { info: 'Heads up', success: 'Saved', warning: 'Sync is slow', error: 'Could not save' };
  const body = {
    info: 'Rules take effect within a minute.',
    success: 'Your routing rule was saved.',
    warning: 'Changes may take a few minutes to appear.',
    error: 'The rule name is already in use.',
  };
  return h(
    'div',
    { style: { width: '100%', display: 'grid', gap: 12, justifyItems: 'start' } },
    h(
      'div',
      { style: { width: '100%' } },
      h(
        InlineNotice,
        {
          type: s.type,
          title: titles[s.type],
          show: shown,
          onClose: on(s.dismiss) ? () => setShown(false) : undefined,
        },
        body[s.type]
      )
    ),
    !shown ? h(Button, { variant: 'secondary', magnetic: false, onClick: () => setShown(true) }, 'Show again') : null
  );
}

/* ------------------------------------------------------------------ *
 * Link, Divider
 * ------------------------------------------------------------------ */

function LinkPreview(s) {
  return h(
    'p',
    { style: { margin: 0, fontSize: 14, color: 'var(--lynn-color-text-secondary)', lineHeight: 1.8 } },
    'Read the ',
    h(
      Link,
      { href: s.kind === 'external' ? 'https://example.com/docs' : '#links', variant: s.variant, disabled: on(s.disabled), external: s.kind === 'external' || undefined },
      'release notes'
    ),
    ' before you upgrade.'
  );
}

function DividerPreview(s) {
  if (s.orientation === 'vertical') {
    return h(
      'div',
      { style: { display: 'flex', alignItems: 'center', height: 32, gap: 0 } },
      h('span', null, 'Queues'),
      h(Divider, { orientation: 'vertical', spacing: s.spacing }),
      h('span', null, 'Rules'),
      h(Divider, { orientation: 'vertical', spacing: s.spacing }),
      h('span', null, 'Reports')
    );
  }
  return h(
    'div',
    { style: { width: '100%' } },
    h('div', null, 'Sign in with email'),
    h(Divider, { label: on(s.label) ? 'or' : undefined, spacing: s.spacing }),
    h('div', null, 'Continue with SSO')
  );
}

/* ------------------------------------------------------------------ *
 * ActionBar, Panel, PageHeader, Wizard
 * ------------------------------------------------------------------ */

function ActionBarPreview(s) {
  const [open, setOpen] = useState(true);
  return h(
    'div',
    { style: { width: '100%', display: 'grid', gap: 12, justifyItems: 'start' } },
    h(Button, { variant: 'secondary', magnetic: false, onClick: () => setOpen((o) => !o) }, open ? 'Clear selection' : 'Select 3 rows'),
    h('div', { style: { width: '100%', minHeight: 56 } },
      h(ActionBar, {
        open,
        message: '3 conversations selected',
        tone: s.tone,
        position: 'inline',
        onDismiss: () => setOpen(false),
        actions: [
          h(Button, { key: 'a', variant: 'secondary', magnetic: false }, 'Reassign'),
          h(Button, { key: 'b', variant: 'primary', magnetic: false }, 'Close all'),
        ],
      })
    )
  );
}

function PanelPreview(s) {
  return h(
    'div',
    { style: { width: '100%' } },
    h(
      Panel,
      {
        title: 'Routing rules',
        description: 'Decide where new conversations go.',
        collapsible: on(s.collapsible),
        variant: s.variant,
        defaultOpen: on(s.open),
        actions: h(Button, { variant: 'secondary', magnetic: false }, 'Add rule'),
        footer: on(s.footer) ? h(Button, { variant: 'primary', magnetic: false }, 'Save') : undefined,
      },
      h('p', { style: { margin: 0 } }, LOREM)
    )
  );
}

function PageHeaderPreview(s) {
  return h(
    'div',
    { style: { width: '100%' } },
    h(PageHeader, {
      title: 'Support, Tier 1',
      description: 'Routing, staffing and service levels for the first-line queue.',
      back: on(s.back) ? { label: 'Queues', href: '#page-header' } : undefined,
      meta: on(s.meta) ? h(Badge, { tone: 'emerald', bordered: true }, 'Live') : undefined,
      divider: on(s.divider),
      actions: [
        h(Button, { key: 'a', variant: 'secondary', magnetic: false }, 'Duplicate'),
        h(Button, { key: 'b', variant: 'primary', magnetic: false }, 'Edit queue'),
      ],
    })
  );
}

function WizardPreview(s) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const steps = [
    {
      id: 'basics',
      label: 'Basics',
      description: 'Name the rule',
      validate: () => {
        if (name.trim() === '') {
          setError('Enter a name to continue.');
          return false;
        }
        setError('');
        return true;
      },
      content: h(TextField, { label: 'Rule name', value: name, onChange: setName, error }),
    },
    { id: 'routing', label: 'Routing', description: 'Pick a queue', content: 'Choose which queue receives matching conversations.' },
    { id: 'extras', label: 'Extras', optional: true, disabled: on(s.skipExtras), content: 'Optional settings.' },
    { id: 'review', label: 'Review', content: 'Check the summary, then finish.' },
  ];
  if (done) {
    return h(
      'div',
      { style: { display: 'grid', gap: 12, justifyItems: 'start' } },
      h(InlineNotice, { type: 'success', title: 'Rule created' }, `"${name}" is live.`),
      h(Button, { variant: 'secondary', magnetic: false, onClick: () => { setDone(false); setName(''); } }, 'Start over')
    );
  }
  return h(
    'div',
    { style: { width: '100%' } },
    h(Wizard, {
      steps,
      allowJump: s.jump,
      onFinish: () => new Promise((resolve) => setTimeout(() => { setDone(true); resolve(); }, 600)),
      onCancel: () => setName(''),
    })
  );
}

/* ------------------------------------------------------------------ *
 * entries
 * ------------------------------------------------------------------ */

export const GROUPS_OVERLAYS = [
  {
    id: 'overlays',
    label: 'Overlays and structure',
    entries: [
      {
        id: 'modal',
        name: 'Modal',
        description:
          'A dialog with focus trap and return, Escape, scrim press, scroll lock, stacking, and a confirm footer. Covers Lyra Modal.',
        usage:
          'keep `open` in your own state and flip it in `onClose`; set `confirmLabel` and `onConfirm` for a yes/no, and `tone="danger"` for destructive work.',
        dont:
          'use it for a status message or to compare against the page behind it - that is `InlineNotice` and `SidePanel`.',
        groups: [
          { label: 'Size', prop: 'size', options: opts('sm', 'md', 'lg', 'xl') },
          { label: 'Tone', prop: 'tone', options: opts('default', 'info', 'warning', 'danger') },
          bool('Escape closes', 'escape', 'No', 'Yes'),
          bool('Scrim press closes', 'outside', 'No', 'Yes'),
        ],
        defaults: { size: 'md', tone: 'default', escape: 'on', outside: 'on' },
        Preview: ModalPreview,
        hook: 'const [open, setOpen] = useState(false);',
        reactImports: ['useState'],
        el: (s) => ({
          t: 'Modal',
          p: {
            open: raw('open', true),
            onClose: raw('() => setOpen(false)', () => {}),
            title: s.tone === 'danger' ? 'Delete routing rule?' : 'Edit routing rule',
            size: s.size !== 'md' ? s.size : undefined,
            tone: s.tone !== 'default' ? s.tone : undefined,
            confirmLabel: s.tone === 'danger' ? 'Delete' : 'Save',
            onConfirm: raw('() => setOpen(false)', () => {}),
            closeOnEscape: on(s.escape) ? undefined : raw('false', false),
            closeOnOutsideClick: on(s.outside) ? undefined : raw('false', false),
          },
          c: LOREM,
        }),
      },
      {
        id: 'side-panel',
        name: 'SidePanel',
        description:
          'A drawer: a modal overlay from either edge, or an inline region that sits beside the page. Optional resize handle. Covers Lyra Side Panel.',
        usage:
          'use `inline` when people keep working in the page beside it, `overlay` for short-lived detail; put Save and Cancel in `footer`.',
        dont:
          'stack a modal on a panel for a routine confirmation, or use `overlay` for something people edit while reading the page.',
        groups: [
          { label: 'Mode', prop: 'mode', options: opts('overlay', 'inline') },
          { label: 'Side', prop: 'side', options: opts('right', 'left') },
          { label: 'Size', prop: 'size', options: opts('sm', 'md', 'lg') },
          bool('Resizable', 'resizable', 'Fixed', 'Resizable'),
        ],
        defaults: { mode: 'overlay', side: 'right', size: 'md', resizable: 'off' },
        block: true,
        stacked: true,
        Preview: SidePanelPreview,
        hook: 'const [open, setOpen] = useState(false);',
        reactImports: ['useState'],
        el: (s) => ({
          t: 'SidePanel',
          p: {
            open: raw('open', true),
            onClose: raw('() => setOpen(false)', () => {}),
            title: 'Queue details',
            mode: s.mode !== 'overlay' ? s.mode : undefined,
            side: s.side !== 'right' ? s.side : undefined,
            size: s.size !== 'md' ? s.size : undefined,
            resizable: on(s.resizable) || undefined,
          },
          c: LOREM,
        }),
      },
      {
        id: 'popover',
        name: 'Popover',
        description:
          'A small floating panel on a trigger, positioned with its own flip and shift, on click or hover. Covers Lyra Popover.',
        usage:
          'give it a `title` when the content is more than a sentence, and pass a real `Button` as the trigger.',
        dont:
          'put a long form in it, or make hover the only way to reach required content - touch and keyboard users need `click`.',
        groups: [
          { label: 'Placement', prop: 'placement', options: opts('bottom', 'top', 'left', 'right', 'bottom-start', 'bottom-end', 'top-start', 'top-end') },
          { label: 'Trigger', prop: 'trigger', options: opts('click', 'hover') },
          bool('Arrow', 'arrow', 'No arrow', 'Arrow'),
        ],
        defaults: { placement: 'bottom', trigger: 'click', arrow: 'on' },
        Preview: PopoverPreview,
        el: (s) => ({
          t: 'Popover',
          p: {
            title: 'Routing rule',
            content: 'Rules run top to bottom and stop at the first match.',
            placement: s.placement !== 'bottom' ? s.placement : undefined,
            trigger: s.trigger !== 'click' ? s.trigger : undefined,
            arrow: on(s.arrow) ? undefined : raw('false', false),
          },
          c: { t: 'Button', p: { variant: 'secondary' }, c: 'About rules' },
        }),
      },
      {
        id: 'info-overlay',
        name: 'InfoOverlay',
        description:
          'A state laid over a region: loading, empty, no results, error or no permission. Covers Lyra Info Overlay.',
        usage:
          'drop it into a `position: relative` region and drive `state` from your fetch; add Retry or Clear filters as the child.',
        dont:
          'leave it covering content that is still usable - unmount it; use `EmptyState` when there is no region to cover.',
        groups: [{ label: 'State', prop: 'state', options: opts('loading', 'empty', 'no-results', 'error', 'no-permission') }],
        defaults: { state: 'no-results' },
        block: true,
        stacked: true,
        Preview: InfoOverlayPreview,
        el: (s) => ({ t: 'InfoOverlay', p: { state: s.state } }),
      },
      {
        id: 'menu',
        name: 'Menu',
        description:
          'An action menu with separators, labels, checkbox and radio items, submenus and full keyboard support (arrows, Home, End, type-ahead). Covers Lyra Menu.',
        usage:
          'describe it as data in `items`; put the destructive action last and mark it `danger`; one level of nesting is plenty.',
        dont:
          'use it to choose a form value (that is `Dropdown`) or for page navigation (use links).',
        groups: [
          { label: 'Shape', prop: 'shape', options: opts('simple', 'nested') },
          { label: 'Placement', prop: 'placement', options: opts('bottom-start', 'bottom-end', 'top-start', 'right-start') },
        ],
        defaults: { shape: 'nested', placement: 'bottom-start' },
        Preview: MenuPreview,
        el: (s) => ({
          t: 'Menu',
          p: {
            items: raw(
              s.shape === 'nested'
                ? "[\n  { id: 'edit', label: 'Edit' },\n  { id: 'share', label: 'Share', items: [{ id: 'link', label: 'Copy link' }] },\n  { type: 'separator' },\n  { id: 'delete', label: 'Delete', danger: true },\n]"
                : "[\n  { id: 'edit', label: 'Edit' },\n  { type: 'separator' },\n  { id: 'delete', label: 'Delete', danger: true },\n]",
              []
            ),
            placement: s.placement !== 'bottom-start' ? s.placement : undefined,
            onSelect: raw('(id) => run(id)', () => {}),
          },
          c: { t: 'Button', p: { variant: 'secondary' }, c: 'Actions' },
        }),
      },
      {
        id: 'link',
        name: 'Link',
        description:
          'A text link that is a real anchor (or a real button for an action), with external handling. Covers Lyra Link.',
        usage:
          'write link text that makes sense out of context; external URLs get target, rel, an icon and a screen-reader note.',
        dont:
          'use it for a primary action (that is `Button`) or wrap block content in it.',
        groups: [
          { label: 'Variant', prop: 'variant', options: opts('inline', 'standalone', 'subtle') },
          { label: 'Destination', prop: 'kind', options: opts('internal', 'external') },
          bool('Disabled', 'disabled', 'Enabled', 'Disabled'),
        ],
        defaults: { variant: 'inline', kind: 'internal', disabled: 'off' },
        Preview: LinkPreview,
        el: (s) => ({
          t: 'Link',
          p: {
            href: s.kind === 'external' ? 'https://example.com/docs' : '/release-notes',
            variant: s.variant !== 'inline' ? s.variant : undefined,
            disabled: on(s.disabled) || undefined,
          },
          c: 'release notes',
        }),
      },
      {
        id: 'divider',
        name: 'Divider',
        description:
          'A hairline between groups, horizontal or vertical, with an optional centred label. Covers Lyra Divider.',
        usage:
          'use `label="or"` for an alternatives break and `subtle` inside dense lists; leave it semantic unless it is purely decorative.',
        dont:
          'stack it with a border on the same edge, or use the label to carry what a heading should.',
        groups: [
          { label: 'Orientation', prop: 'orientation', options: opts('horizontal', 'vertical') },
          { label: 'Spacing', prop: 'spacing', options: opts('none', 'sm', 'md', 'lg') },
          bool('Label', 'label', 'None', 'With label'),
        ],
        defaults: { orientation: 'horizontal', spacing: 'md', label: 'on' },
        block: true,
        stacked: true,
        Preview: DividerPreview,
        el: (s) => ({
          t: 'Divider',
          p: {
            orientation: s.orientation !== 'horizontal' ? s.orientation : undefined,
            label: on(s.label) && s.orientation === 'horizontal' ? 'or' : undefined,
            spacing: s.spacing !== 'md' ? s.spacing : undefined,
          },
        }),
      },
      {
        id: 'action-bar',
        name: 'ActionBar',
        description:
          'A bar for a temporary state with actions: bulk selection, a running job. Announced politely, inline or floating. Covers Lyra Action Bar.',
        usage:
          'drive `open` from the state that makes it relevant, keep `message` short and factual, and offer one or two actions.',
        dont:
          'use it for a transient confirmation (that is `useToast`) or leave a floating bar over the last rows of a list.',
        groups: [{ label: 'Tone', prop: 'tone', options: opts('default', 'info', 'success', 'danger') }],
        defaults: { tone: 'default' },
        block: true,
        stacked: true,
        Preview: ActionBarPreview,
        el: (s) => ({
          t: 'ActionBar',
          p: {
            open: raw('selected.length > 0', true),
            message: '3 conversations selected',
            tone: s.tone !== 'default' ? s.tone : undefined,
            actions: raw("<Button variant=\"secondary\">Reassign</Button>", null),
            onDismiss: raw('() => setSelected([])', () => {}),
          },
        }),
      },
      {
        id: 'panel',
        name: 'Panel',
        description:
          'A titled content panel with actions, footer and an optional animated collapse. Covers Lyra Panel.',
        usage:
          'group one topic of a form or settings page; use `collapsible` with `defaultOpen={false}` for advanced groups.',
        dont:
          'nest collapsible panels, hide required fields in a collapsed one, or use it as the page container.',
        groups: [
          { label: 'Variant', prop: 'variant', options: opts('outlined', 'raised', 'flat') },
          bool('Collapsible', 'collapsible', 'Fixed', 'Collapsible'),
          bool('Expanded', 'open', 'Collapsed', 'Expanded'),
          bool('Footer', 'footer', 'None', 'With footer'),
        ],
        defaults: { variant: 'outlined', collapsible: 'on', open: 'on', footer: 'off' },
        block: true,
        stacked: true,
        Preview: PanelPreview,
        el: (s) => ({
          t: 'Panel',
          p: {
            title: 'Routing rules',
            description: 'Decide where new conversations go.',
            collapsible: on(s.collapsible) || undefined,
            variant: s.variant !== 'outlined' ? s.variant : undefined,
            defaultOpen: on(s.open) ? undefined : raw('false', false),
          },
          c: LOREM,
        }),
      },
      {
        id: 'wizard',
        name: 'Wizard',
        description:
          'A multi-step form flow: a numbered step list, one step at a time, per-step validation, skipped steps, focus and live announcements. Covers Lyra Wizard (parallel steps are not built).',
        usage:
          'describe the flow as `steps`, keep field state in your own form (content stays mounted), and return `false` from `validate` to hold people on a step.',
        dont:
          'use it for a short form, hide why validation failed, or use it as page navigation; `Stepper` is the read-only walkthrough.',
        groups: [
          { label: 'Step list jumps', prop: 'jump', options: opts('visited', 'any', 'none') },
          bool('Extras step', 'skipExtras', 'Included', 'Skipped'),
        ],
        defaults: { jump: 'visited', skipExtras: 'off' },
        block: true,
        stacked: true,
        Preview: WizardPreview,
        el: (s) => ({
          t: 'Wizard',
          p: {
            steps: raw("[\n  { id: 'basics', label: 'Basics', content: <BasicsForm />, validate },\n  { id: 'routing', label: 'Routing', content: <RoutingForm /> },\n  { id: 'review', label: 'Review', content: <Summary /> },\n]", []),
            allowJump: s.jump !== 'visited' ? s.jump : undefined,
            onFinish: raw('save', () => {}),
          },
        }),
      },
      {
        id: 'page-header',
        name: 'PageHeader',
        description:
          'The top of a page: back link, title, badges, description and actions. Covers Lyra page headers.',
        usage:
          'one per page; put the primary action first in `actions`; use `back` for a detail page or `breadcrumb` for deeper hierarchy.',
        dont:
          'use two on a page, or more than three actions (move the rest into a `Menu`).',
        groups: [
          bool('Back link', 'back', 'None', 'Back to queues'),
          bool('Status badge', 'meta', 'None', 'Badge'),
          bool('Divider', 'divider', 'None', 'Hairline'),
        ],
        defaults: { back: 'on', meta: 'on', divider: 'off' },
        block: true,
        stacked: true,
        Preview: PageHeaderPreview,
        el: (s) => ({
          t: 'PageHeader',
          p: {
            title: 'Support, Tier 1',
            description: 'Routing, staffing and service levels for the first-line queue.',
            back: on(s.back) ? raw("{ label: 'Queues', href: '/queues' }", null) : undefined,
            actions: raw('<Button>Edit queue</Button>', null),
            divider: on(s.divider) || undefined,
          },
        }),
      },
      {
        id: 'empty-state',
        name: 'EmptyState',
        description:
          'The empty, no-results and error state: icon, title, one sentence, next action. Covers Lyra empty-state pattern and Agentic EmptyState.',
        usage:
          'name what is missing, say why in one sentence, and offer the one action that fixes it.',
        dont:
          'apologise, stack more than two actions, or use it for a loading state.',
        groups: [
          { label: 'Tone', prop: 'tone', options: opts('neutral', 'info', 'danger') },
          { label: 'Size', prop: 'size', options: opts('sm', 'md', 'lg') },
          bool('Action', 'action', 'None', 'With button'),
        ],
        defaults: { tone: 'neutral', size: 'md', action: 'on' },
        block: true,
        stacked: true,
        Preview: EmptyPreview,
        el: (s) => ({
          t: 'EmptyState',
          p: {
            title: 'No queues match these filters',
            description: 'Clear a filter to see more, or add a queue to start tracking it.',
            tone: s.tone !== 'neutral' ? s.tone : undefined,
            size: s.size !== 'md' ? s.size : undefined,
            icon: { t: 'IconLock', p: { size: 22 } },
          },
          c: on(s.action) ? { t: 'Button', p: { variant: 'secondary' }, c: 'Clear filters' } : undefined,
        }),
      },
      {
        id: 'inline-notice',
        name: 'InlineNotice',
        description:
          'An in-page notice that is announced and can be dismissed. Built on Alert because Alert has no live role and no close. Covers Lyra Inline Notification.',
        usage:
          'show it next to the thing it is about, keep `show` in your state, and let the default role stand: errors interrupt, the rest wait.',
        dont:
          'use it for a message that should vanish by itself (that is `useToast`), or stack several; for static guidance use `Alert`.',
        groups: [
          { label: 'Type', prop: 'type', options: opts('info', 'success', 'warning', 'error') },
          bool('Dismiss', 'dismiss', 'None', 'Closable'),
        ],
        defaults: { type: 'info', dismiss: 'on' },
        block: true,
        stacked: true,
        Preview: NoticePreview,
        el: (s) => ({
          t: 'InlineNotice',
          p: {
            type: s.type !== 'info' ? s.type : undefined,
            title: 'Could not save',
            show: raw('show', true),
            onClose: on(s.dismiss) ? raw('() => setShow(false)', () => {}) : undefined,
          },
          c: 'The rule name is already in use.',
        }),
      },
    ],
  },
];

