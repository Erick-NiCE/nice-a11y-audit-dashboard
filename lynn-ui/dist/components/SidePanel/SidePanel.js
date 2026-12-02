import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from 'react';
import { IconX, OverlayPortal, cx, useFocusScope, usePresence, } from '../Overlay/overlayKit.js';
const SIZE_PX = { sm: 320, md: 420, lg: 600 };
/**
 * A side panel (drawer).
 *
 * In `overlay` mode it behaves like a dialog that slides in from an edge:
 * portaled, themed, focus trapped and returned, Escape and scrim close it,
 * the page behind is `inert` and scroll is locked. In `inline` mode it stays
 * in the layout flow as a `complementary` region beside your content. It
 * slides in and out, and is instant under `prefers-reduced-motion`.
 *
 * `resizable` adds a separator on the inner edge: drag it, or focus it and
 * use Arrow keys (Shift for a bigger step), Home and End.
 *
 * Usage: use it for detail, edit and filter work that should keep the page
 * behind it in view (`inline`) or that is short-lived (`overlay`). Put the
 * Save and Cancel pair in `footer` so it stays visible while the body
 * scrolls. Keep `open` in your own state and flip it in `onClose`.
 *
 * Don't: don't use `overlay` mode for something people must keep editing
 * while they read the page (use `inline`), and don't stack a modal on top of
 * a panel for a routine confirmation; put the confirmation in the footer.
 * Don't use it for a one-question decision; that is `Modal`.
 */
export function SidePanel(props) {
    const { open, mode = 'overlay' } = props;
    const { mounted, shown } = usePresence(open, 240);
    if (!mounted)
        return null;
    return mode === 'overlay' ? (_jsx(OverlayDrawer, { ...props, shown: shown })) : (_jsx(PanelSurface, { ...props, shown: shown, inline: true }));
}
function OverlayDrawer(props) {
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
        }, children: [_jsx("div", { className: "lynn-overlay-scrim", "data-state": shown ? 'open' : 'closed', ref: scrimRef }), _jsx(PanelSurface, { ...props, shown: shown, inline: false })] }));
}
function PanelSurface(props) {
    const { open, onClose, title, description, children, footer, side = 'right', size = 'md', resizable = false, defaultWidth, minWidth = 280, maxWidth = 900, showClose = true, closeLabel = 'Close', initialFocusRef, returnFocusRef, className, style, shown, inline, } = props;
    const ref = useRef(null);
    const titleId = useId();
    const descId = useId();
    const [width, setWidth] = useState(defaultWidth ?? SIZE_PX[size]);
    useFocusScope(open, ref, {
        initialFocus: initialFocusRef,
        returnFocus: returnFocusRef,
    });
    const clamp = (value) => Math.max(minWidth, Math.min(maxWidth, Math.round(value)));
    const effectiveWidth = resizable || defaultWidth != null ? clamp(width) : SIZE_PX[size];
    const onHandleKey = (event) => {
        const step = event.shiftKey ? 48 : 16;
        // Growing means moving the handle away from the anchored edge.
        const grow = side === 'right' ? 'ArrowLeft' : 'ArrowRight';
        const shrink = side === 'right' ? 'ArrowRight' : 'ArrowLeft';
        if (event.key === grow)
            setWidth(clamp(effectiveWidth + step));
        else if (event.key === shrink)
            setWidth(clamp(effectiveWidth - step));
        else if (event.key === 'Home')
            setWidth(minWidth);
        else if (event.key === 'End')
            setWidth(maxWidth);
        else
            return;
        event.preventDefault();
    };
    const onHandleDown = (event) => {
        event.preventDefault();
        const startX = event.clientX;
        const startWidth = effectiveWidth;
        const handle = event.currentTarget;
        handle.setPointerCapture(event.pointerId);
        const move = (e) => {
            const delta = side === 'right' ? startX - e.clientX : e.clientX - startX;
            setWidth(clamp(startWidth + delta));
        };
        const up = () => {
            handle.removeEventListener('pointermove', move);
            handle.removeEventListener('pointerup', up);
            handle.removeEventListener('pointercancel', up);
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', up);
        handle.addEventListener('pointercancel', up);
    };
    const classes = cx('lynn-sidepanel', `lynn-sidepanel-${side}`, inline ? 'lynn-sidepanel-inline' : 'lynn-sidepanel-overlay', className);
    return (_jsxs("aside", { ref: ref, className: classes, style: { ...style, ['--lynn-sidepanel-width']: `${effectiveWidth}px` }, 
        // A modal drawer is a dialog; an inline one is a landmark.
        role: inline ? 'complementary' : 'dialog', "aria-modal": inline ? undefined : 'true', "aria-labelledby": titleId, "aria-describedby": description != null ? descId : undefined, tabIndex: -1, "data-lynn-focus-root": "true", "data-state": shown ? 'open' : 'closed', children: [resizable ? (_jsx("div", { className: "lynn-sidepanel-resize", role: "separator", "aria-orientation": "vertical", "aria-label": "Resize panel", "aria-valuenow": effectiveWidth, "aria-valuemin": minWidth, "aria-valuemax": maxWidth, tabIndex: 0, onKeyDown: onHandleKey, onPointerDown: onHandleDown })) : null, _jsxs("header", { className: "lynn-sidepanel-header", children: [_jsxs("div", { className: "lynn-sidepanel-heading", children: [_jsx("h2", { className: "lynn-sidepanel-title", id: titleId, children: title }), description != null ? (_jsx("p", { className: "lynn-sidepanel-description", id: descId, children: description })) : null] }), showClose ? (_jsx("button", { type: "button", className: "lynn-overlay-close", "aria-label": closeLabel, onClick: () => onClose('close'), children: _jsx(IconX, { size: 16 }) })) : null] }), _jsx("div", { className: "lynn-sidepanel-body", "data-lynn-focus-body": "true", children: children }), footer != null ? _jsx("footer", { className: "lynn-sidepanel-footer", children: footer }) : null] }));
}
