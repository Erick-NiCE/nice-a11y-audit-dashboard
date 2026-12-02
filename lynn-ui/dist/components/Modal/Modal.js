import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef } from 'react';
import { Button } from '../Button/Button.js';
import { IconAlertCircle, IconAlertTriangle, IconInfoCircle, IconX, OverlayPortal, cx, useFocusScope, usePresence, } from '../Overlay/overlayKit.js';
const TONE_ICON = {
    info: IconInfoCircle,
    warning: IconAlertTriangle,
    danger: IconAlertCircle,
};
/**
 * A modal dialog.
 *
 * Portaled to <body> and stamped with the active Lynn theme. On open, focus
 * moves into the dialog (first form field, or Cancel for a destructive
 * `tone`) and Tab is trapped there; the rest of the page is `inert` and
 * scroll is locked. Escape and a scrim press call `onClose`. On close, focus
 * returns to whatever opened it. Stacks: a dialog opened from a dialog sits on
 * top, and Escape closes only the top one. Enter and exit are a short fade and
 * rise, and are instant under `prefers-reduced-motion`.
 *
 * Usage: keep `open` in your own state and flip it in `onClose`. For a yes or
 * no decision set `confirmLabel` and `onConfirm` (the standard footer), and
 * `tone="danger"` when the action destroys something. Put the first field in
 * the body, not a button, so it takes initial focus. For unsaved changes,
 * ignore `escape` and `outside` in `onClose` and ask first.
 *
 * Don't: don't use a modal for content people need to compare with the page
 * behind it (use `SidePanel`), or for a status message (use `InlineNotice` or
 * `useToast`). Don't nest more than two deep. Don't put a second primary
 * action in `footer`; one dialog, one decision.
 */
export function Modal(props) {
    const { open } = props;
    const { mounted, shown } = usePresence(open);
    if (!mounted)
        return null;
    return _jsx(ModalPortal, { ...props, shown: shown });
}
function ModalPortal(props) {
    const { open, onClose, closeOnEscape = true, closeOnOutsideClick = true, shown, } = props;
    const scrimRef = useRef(null);
    return (_jsxs(OverlayPortal, { lockPageScroll: true, active: open, layer: {
            kind: 'modal',
            escape: open && closeOnEscape,
            outside: false,
            dismiss: (reason) => {
                if (open && reason === 'escape')
                    onClose('escape');
            },
            onSelfPointerDown: (target) => {
                if (open && closeOnOutsideClick && target === scrimRef.current) {
                    onClose('outside');
                    return true;
                }
                return false;
            },
        }, children: [_jsx("div", { className: "lynn-overlay-scrim", "data-state": shown ? 'open' : 'closed', ref: scrimRef }), _jsx(ModalSurface, { ...props, shown: shown, scrimRef: scrimRef })] }));
}
function ModalSurface(props) {
    const { open, onClose, title, description, children, size = 'md', tone = 'default', showToneIcon = true, footer, confirmLabel, cancelLabel = 'Cancel', onConfirm, confirmDisabled, confirmLoading, showClose = true, role, initialFocusRef, returnFocusRef, closeLabel = 'Close', className, style, shown, } = props;
    const dialogRef = useRef(null);
    const cancelRef = useRef(null);
    const titleId = useId();
    const descId = useId();
    const destructive = tone === 'danger' || tone === 'warning';
    const resolvedRole = role ?? (destructive ? 'alertdialog' : 'dialog');
    useFocusScope(open, dialogRef, {
        initialFocus: initialFocusRef ??
            (destructive
                ? () => cancelRef.current?.querySelector('button') ?? null
                : undefined),
        returnFocus: returnFocusRef,
    });
    const ToneIcon = tone !== 'default' && showToneIcon ? TONE_ICON[tone] : null;
    const hasStandardFooter = footer == null && confirmLabel != null;
    return (
    // The scrim fills the host; this wrapper centers the dialog and lets the
    // scrim take presses that land beside it.
    _jsx("div", { className: "lynn-modal-wrap", "data-state": shown ? 'open' : 'closed', children: _jsxs("div", { ref: dialogRef, className: cx('lynn-modal', `lynn-modal-${size}`, `lynn-modal-tone-${tone}`, className), style: style, role: resolvedRole, "aria-modal": "true", "aria-labelledby": titleId, "aria-describedby": description != null ? descId : undefined, tabIndex: -1, "data-lynn-focus-root": "true", "data-state": shown ? 'open' : 'closed', children: [_jsxs("header", { className: "lynn-modal-header", children: [ToneIcon ? (_jsx("span", { className: "lynn-modal-tone-icon", "aria-hidden": "true", children: _jsx(ToneIcon, { size: 20 }) })) : null, _jsxs("div", { className: "lynn-modal-heading", children: [_jsx("h2", { className: "lynn-modal-title", id: titleId, children: title }), description != null ? (_jsx("p", { className: "lynn-modal-description", id: descId, children: description })) : null] }), showClose ? (_jsx("button", { type: "button", className: "lynn-overlay-close", "aria-label": closeLabel, onClick: () => onClose('close'), children: _jsx(IconX, { size: 16 }) })) : null] }), _jsx("div", { className: "lynn-modal-body", "data-lynn-focus-body": "true", children: children }), footer != null ? (_jsx("footer", { className: "lynn-modal-footer", children: footer })) : hasStandardFooter ? (_jsxs("footer", { className: "lynn-modal-footer", children: [cancelLabel !== '' ? (_jsx("span", { ref: cancelRef, className: "lynn-modal-footer-slot", children: _jsx(Button, { variant: "secondary", onClick: () => onClose('cancel'), disabled: confirmLoading, magnetic: false, children: cancelLabel }) })) : null, _jsx("span", { className: cx('lynn-modal-footer-slot', tone === 'danger' && 'lynn-modal-confirm-danger'), children: _jsx(Button, { variant: "primary", onClick: onConfirm, disabled: confirmDisabled, loading: confirmLoading, magnetic: false, children: confirmLabel }) })] })) : null] }) }));
}
