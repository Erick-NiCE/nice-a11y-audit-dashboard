import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId } from 'react';
import { IconX, cx, usePresence } from '../Overlay/overlayKit.js';
/**
 * A bar for a contextual, temporary set of actions: bulk selection, a running
 * job with a Stop button, an unsaved-changes strip.
 *
 * It is a `role="region"` with a label. The message is also written to an
 * always-mounted `aria-live="polite"` region (a live region added at the same
 * moment as its text is often missed), so it is announced when the bar opens
 * and whenever the message changes. Enter and exit are a slide and fade, and
 * instant under `prefers-reduced-motion`.
 *
 * Usage: drive `open` from the state that makes the bar relevant (a selection
 * count above zero). Keep `message` short and factual, and the actions to the
 * one or two that act on it. Use `floating` over long scrolling lists.
 *
 * Don't: don't use it for a transient confirmation (use `useToast`), or for
 * a persistent page toolbar. Don't put a form in it. Don't leave a floating
 * bar covering the last rows of a list without bottom padding on the list.
 */
export function ActionBar(props) {
    const { open, message, actions, onDismiss, position = 'inline', tone = 'default', ariaLabel = 'Actions', liveMessage, dismissLabel = 'Dismiss', className, style, } = props;
    const { mounted, shown } = usePresence(open, 220);
    const liveId = useId();
    return (_jsxs(_Fragment, { children: [mounted ? (_jsxs("div", { role: "region", "aria-label": ariaLabel, className: cx('lynn-actionbar', `lynn-actionbar-${position}`, `lynn-actionbar-${tone}`, className), style: style, "data-state": shown ? 'open' : 'closed', children: [_jsx("div", { className: "lynn-actionbar-message", children: message }), actions != null ? _jsx("div", { className: "lynn-actionbar-actions", children: actions }) : null, onDismiss ? (_jsx("button", { type: "button", className: "lynn-overlay-close lynn-actionbar-dismiss", "aria-label": dismissLabel, onClick: onDismiss, children: _jsx(IconX, { size: 14 }) })) : null] })) : null, _jsx("div", { id: liveId, className: "lynn-actionbar-live", "aria-live": "polite", role: "status", children: open ? (liveMessage ?? (typeof message === 'string' ? message : '')) : '' })] }));
}
