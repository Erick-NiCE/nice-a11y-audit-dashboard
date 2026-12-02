import type { CSSProperties, ReactNode } from 'react';
import { IconLock } from '../../icons/icons.js';
import { EmptyState } from '../EmptyState/EmptyState.js';
import type { EmptyStateTone } from '../EmptyState/EmptyState.js';
import { Spinner } from '../Spinner/Spinner.js';
import { IconAlertTriangle, IconInbox, IconSearch, cx } from '../Overlay/overlayKit.js';

export type InfoOverlayState =
  | 'loading'
  | 'empty'
  | 'no-results'
  | 'error'
  | 'no-permission';

export interface InfoOverlayProps {
  /**
   * What the region is telling people. `loading` shows a spinner; `empty` is
   * nothing created yet; `no-results` is a search or filter with no matches;
   * `error` is a failed load; `no-permission` is access denied.
   */
  state: InfoOverlayState;
  /** Overrides the preset title. */
  title?: ReactNode;
  /** Overrides the preset sentence. */
  description?: ReactNode;
  /** Overrides the preset icon. */
  icon?: ReactNode;
  /** The next step (`Button`): Retry, Clear filters, Create. */
  children?: ReactNode;
  /**
   * `cover` (default) is absolutely positioned over the nearest positioned
   * ancestor, with a scrim, so it can hide a grid or list that failed to
   * load. `flow` renders in place with no scrim.
   */
  mode?: 'cover' | 'flow';
  /** Heading level. Default 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
  style?: CSSProperties;
}

const PRESETS: Record<
  InfoOverlayState,
  { title: string; description: string; tone: EmptyStateTone }
> = {
  loading: { title: 'Loading', description: 'This will only take a moment.', tone: 'neutral' },
  empty: { title: 'Nothing here yet', description: 'Items you create will show up here.', tone: 'info' },
  'no-results': {
    title: 'No results',
    description: 'Try a different search or clear your filters.',
    tone: 'neutral',
  },
  error: {
    title: 'Could not load this',
    description: 'Check your connection and try again.',
    tone: 'danger',
  },
  'no-permission': {
    title: 'You do not have access',
    description: 'Ask an admin to give you permission.',
    tone: 'neutral',
  },
};

/**
 * A state laid over a region: loading, empty, no results, error, or no
 * permission.
 *
 * Covers Lyra's Info-Overlay. It is `EmptyState` with a preset per state and
 * a `cover` mode that sits over a positioned container (a grid, a card, a
 * panel) so the region reports its own condition. `loading` renders a
 * spinner and sets `aria-busy`; `error` is announced as an alert, the rest as
 * a polite status.
 *
 * Usage: put it as a child of the positioned region and drive `state` from
 * your data fetch. Give the container `position: relative` and a min height.
 * Add the one action that helps (Retry for `error`, Clear filters for
 * `no-results`) as `children`, and override the copy when the preset is not
 * specific enough.
 *
 * Don't: don't leave a `cover` overlay up while content is still usable
 * beneath it; unmount it. Don't use it for a whole-page empty state with no
 * region to cover (use `EmptyState`), or for a long operation with progress
 * (use `ProgressBar`).
 */
export function InfoOverlay(props: InfoOverlayProps) {
  const {
    state,
    title,
    description,
    icon,
    children,
    mode = 'cover',
    headingLevel = 2,
    className,
    style,
  } = props;
  const preset = PRESETS[state];

  const defaultIcon =
    state === 'loading' ? (
      <Spinner size="lg" tone="dark" ariaLabel={null} />
    ) : state === 'error' ? (
      <IconAlertTriangle size={22} />
    ) : state === 'no-permission' ? (
      <IconLock size={22} />
    ) : state === 'no-results' ? (
      <IconSearch size={22} />
    ) : (
      <IconInbox size={22} />
    );

  return (
    <div
      className={cx('lynn-infooverlay', `lynn-infooverlay-${mode}`, className)}
      style={style}
      aria-busy={state === 'loading' || undefined}
    >
      <EmptyState
        title={title ?? preset.title}
        description={description ?? preset.description}
        icon={icon ?? defaultIcon}
        tone={preset.tone}
        role={state === 'error' ? 'alert' : 'status'}
        headingLevel={headingLevel}
        size="md"
      >
        {children}
      </EmptyState>
    </div>
  );
}
