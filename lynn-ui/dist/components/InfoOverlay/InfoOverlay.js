import { jsx as _jsx } from "react/jsx-runtime";
import { IconLock } from '../../icons/icons.js';
import { EmptyState } from '../EmptyState/EmptyState.js';
import { Spinner } from '../Spinner/Spinner.js';
import { IconAlertTriangle, IconInbox, IconSearch, cx } from '../Overlay/overlayKit.js';
const PRESETS = {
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
export function InfoOverlay(props) {
    const { state, title, description, icon, children, mode = 'cover', headingLevel = 2, className, style, } = props;
    const preset = PRESETS[state];
    const defaultIcon = state === 'loading' ? (_jsx(Spinner, { size: "lg", tone: "dark", ariaLabel: null })) : state === 'error' ? (_jsx(IconAlertTriangle, { size: 22 })) : state === 'no-permission' ? (_jsx(IconLock, { size: 22 })) : state === 'no-results' ? (_jsx(IconSearch, { size: 22 })) : (_jsx(IconInbox, { size: 22 }));
    return (_jsx("div", { className: cx('lynn-infooverlay', `lynn-infooverlay-${mode}`, className), style: style, "aria-busy": state === 'loading' || undefined, children: _jsx(EmptyState, { title: title ?? preset.title, description: description ?? preset.description, icon: icon ?? defaultIcon, tone: preset.tone, role: state === 'error' ? 'alert' : 'status', headingLevel: headingLevel, size: "md", children: children }) }));
}
