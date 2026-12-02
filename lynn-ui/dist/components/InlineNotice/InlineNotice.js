import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Alert } from '../Alert/Alert.js';
import { IconAlertCircle, IconAlertTriangle, IconCircleCheck, IconInfoCircle, IconX, cx, } from '../Overlay/overlayKit.js';
const MAP = {
    info: { variant: 'info', Icon: IconInfoCircle },
    success: { variant: 'success', Icon: IconCircleCheck },
    warning: { variant: 'warning', Icon: IconAlertTriangle },
    error: { variant: 'danger', Icon: IconAlertCircle },
};
/**
 * An in-page notice that can be announced and dismissed: Lyra's
 * Inline-Notification.
 *
 * It exists because `Alert` is static page content: no live-region role and
 * no dismiss. `InlineNotice` composes `Alert` (so the tints cannot drift) and
 * adds the two behaviours Lyra's version has: a role so a notice that appears
 * after an action is announced, and a labelled close button. The type is
 * always carried by an icon and text, never colour alone.
 *
 * Usage: show it next to the thing it is about (above a form for a save
 * error, in a card for a sync warning). Keep `show` in your state and flip
 * it in `onClose`. Let the default role stand: errors interrupt, the rest wait.
 *
 * Don't: don't use it for a message that should vanish by itself (use
 * `useToast`), and don't stack several; merge them. For static, always-on
 * guidance with no live behaviour, use `Alert`.
 */
export function InlineNotice(props) {
    const { type = 'info', title, children, show = true, onClose, role, icon, closeLabel = 'Dismiss', className, style, } = props;
    if (!show)
        return null;
    const { variant, Icon } = MAP[type];
    const resolved = role ?? (type === 'error' || type === 'warning' ? 'alert' : 'status');
    return (_jsxs("div", { className: cx('lynn-notice', onClose && 'lynn-notice-closable', className), style: style, role: resolved === 'none' ? undefined : resolved, children: [_jsx(Alert, { variant: variant, title: title, icon: icon ?? _jsx(Icon, { size: 16 }), children: children }), onClose ? (_jsx("button", { type: "button", className: "lynn-overlay-close lynn-notice-close", "aria-label": closeLabel, onClick: onClose, children: _jsx(IconX, { size: 14 }) })) : null] }));
}
