import type { CSSProperties, ReactNode } from 'react';
export type InfoOverlayState = 'loading' | 'empty' | 'no-results' | 'error' | 'no-permission';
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
export declare function InfoOverlay(props: InfoOverlayProps): import("react").JSX.Element;
