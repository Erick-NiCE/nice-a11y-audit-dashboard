import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Internal toolkit for the overlays group (Modal, SidePanel, Popover, Menu).
 *
 * Not exported from the package. It owns the six things every overlay needs
 * and that must be shared so two overlays can stack correctly:
 *
 *   - a portal host that copies the active Lynn theme onto itself (a node
 *     portaled to <body> is outside `.lynn-root`, so without this a `light`
 *     page would open a `lynn`-themed dialog);
 *   - one document-level layer stack: Escape and outside-pointer dismiss the
 *     TOP layer only, Tab is trapped in the top modal, and everything under a
 *     modal is made `inert`;
 *   - a ref-counted scroll lock;
 *   - presence (mount, enter, exit) that collapses to instant under
 *     `prefers-reduced-motion`;
 *   - focus scope (initial focus, return focus);
 *   - collision-aware positioning (flip + shift + max-height) with no
 *     dependency.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState, } from 'react';
import { createPortal } from 'react-dom';
/* ------------------------------------------------------------------ *
 * small helpers
 * ------------------------------------------------------------------ */
export function prefersReducedMotion() {
    if (typeof window === 'undefined' || !window.matchMedia)
        return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
const FOCUSABLE = [
    'a[href]',
    'area[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'summary',
    '[contenteditable="true"]',
    '[tabindex]:not([tabindex="-1"])',
].join(',');
export function getFocusable(root) {
    return Array.from(root.querySelectorAll(FOCUSABLE)).filter((el) => {
        if (el.closest('[inert]') || el.closest('[hidden]'))
            return false;
        if (el.getAttribute('aria-hidden') === 'true')
            return false;
        if (el.getClientRects().length === 0)
            return false;
        return getComputedStyle(el).visibility !== 'hidden';
    });
}
export function cx(...parts) {
    return parts.filter(Boolean).join(' ');
}
let idSeed = 0;
export function nextId(prefix) {
    idSeed += 1;
    return `${prefix}-${idSeed}`;
}
/* ------------------------------------------------------------------ *
 * scroll lock (ref-counted)
 * ------------------------------------------------------------------ */
let lockCount = 0;
let savedOverflow = '';
let savedPadding = '';
export function lockScroll() {
    const html = document.documentElement;
    if (lockCount === 0) {
        const scrollbar = window.innerWidth - html.clientWidth;
        savedOverflow = html.style.overflow;
        savedPadding = html.style.paddingRight;
        html.style.overflow = 'hidden';
        if (scrollbar > 0)
            html.style.paddingRight = `${scrollbar}px`;
    }
    lockCount += 1;
    let released = false;
    return () => {
        if (released)
            return;
        released = true;
        lockCount -= 1;
        if (lockCount === 0) {
            html.style.overflow = savedOverflow;
            html.style.paddingRight = savedPadding;
        }
    };
}
const layers = [];
let listening = false;
const inertMarked = new Set();
function topLayer() {
    return layers[layers.length - 1];
}
function containsTarget(layer, target) {
    if (layer.el()?.contains(target))
        return true;
    return layer.trigger?.()?.contains(target) ?? false;
}
function onKeyDown(event) {
    const top = topLayer();
    if (!top)
        return;
    if (event.key === 'Escape') {
        if (event.defaultPrevented)
            return;
        if (top.escape) {
            event.preventDefault();
            event.stopPropagation();
            top.dismiss('escape');
        }
        return;
    }
    if (event.key !== 'Tab')
        return;
    const host = top.el();
    if (!host)
        return;
    if (top.kind === 'anchored') {
        // Non-modal layers do not keep focus: Tab hands it back to the trigger
        // and lets the browser carry on from there.
        const trigger = top.tabReturn?.() ?? top.trigger?.();
        top.dismiss('tab');
        if (trigger)
            trigger.focus({ preventScroll: true });
        return;
    }
    const items = getFocusable(host);
    if (items.length === 0) {
        event.preventDefault();
        return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (!active || !host.contains(active)) {
        event.preventDefault();
        first.focus();
    }
    else if (event.shiftKey && (active === first || active.dataset.lynnFocusRoot)) {
        event.preventDefault();
        last.focus();
    }
    else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
    }
}
function onPointerDown(event) {
    const target = event.target;
    if (!target || layers.length === 0)
        return;
    let inside = -1;
    for (let i = layers.length - 1; i >= 0; i -= 1) {
        if (containsTarget(layers[i], target)) {
            inside = i;
            break;
        }
    }
    let consumed = false;
    for (let i = layers.length - 1; i > inside; i -= 1) {
        const layer = layers[i];
        if (layer.outside) {
            consumed = true;
            layer.dismiss('outside');
        }
    }
    if (!consumed && inside >= 0) {
        const handled = layers[inside].onSelfPointerDown?.(target);
        if (handled) {
            // The press already closed the layer and returned focus to the opener;
            // stop the mousedown that follows from blurring it again.
            document.addEventListener('mousedown', (e) => e.preventDefault(), {
                once: true,
                capture: true,
            });
        }
    }
}
function onFocusIn(event) {
    const target = event.target;
    const top = topLayer();
    if (!target || !top || top.kind !== 'modal')
        return;
    for (const layer of layers)
        if (layer.el()?.contains(target))
            return;
    if (target.closest?.('[data-lynn-keep-active]'))
        return;
    const host = top.el();
    if (!host)
        return;
    const [first] = getFocusable(host);
    (first ?? host).focus({ preventScroll: true });
}
function syncInert() {
    let modalIndex = -1;
    for (let i = layers.length - 1; i >= 0; i -= 1) {
        if (layers[i].kind === 'modal') {
            modalIndex = i;
            break;
        }
    }
    const wanted = new Set();
    if (modalIndex >= 0) {
        const live = layers.slice(modalIndex).map((l) => l.el());
        for (const child of Array.from(document.body.children)) {
            if (child.tagName === 'SCRIPT' || child.tagName === 'STYLE')
                continue;
            if (child.dataset.lynnKeepActive != null)
                continue;
            if (live.some((el) => el && (child === el || child.contains(el))))
                continue;
            wanted.add(child);
        }
    }
    for (const el of Array.from(inertMarked)) {
        if (!wanted.has(el)) {
            el.removeAttribute('inert');
            inertMarked.delete(el);
        }
    }
    for (const el of wanted) {
        if (!inertMarked.has(el) && !el.hasAttribute('inert')) {
            el.setAttribute('inert', '');
            inertMarked.add(el);
        }
    }
}
function registerLayer(layer) {
    layers.push(layer);
    if (!listening) {
        listening = true;
        document.addEventListener('keydown', onKeyDown, true);
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('focusin', onFocusIn);
    }
    syncInert();
    return () => {
        const index = layers.indexOf(layer);
        if (index >= 0)
            layers.splice(index, 1);
        syncInert();
        if (layers.length === 0 && listening) {
            listening = false;
            document.removeEventListener('keydown', onKeyDown, true);
            document.removeEventListener('pointerdown', onPointerDown, true);
            document.removeEventListener('focusin', onFocusIn);
        }
    };
}
/**
 * Portals `children` to a fresh `<div class="lynn-overlay-root">` on <body>,
 * stamps it with the active Lynn theme, and registers it in the layer stack.
 */
export function OverlayPortal(props) {
    const { children, layer, lockPageScroll = false, active = true, hostRef } = props;
    const anchorRef = useRef(null);
    const [host, setHost] = useState(null);
    const layerRef = useRef(layer);
    layerRef.current = layer;
    useLayoutEffect(() => {
        const el = document.createElement('div');
        el.className = 'lynn-overlay-root';
        el.dataset.kind = layerRef.current.kind;
        const source = anchorRef.current?.closest('[data-lynn-theme]');
        const copy = () => {
            const theme = source?.getAttribute('data-lynn-theme');
            if (theme)
                el.setAttribute('data-lynn-theme', theme);
            else
                el.removeAttribute('data-lynn-theme');
        };
        copy();
        document.body.appendChild(el);
        let observer = null;
        if (source) {
            observer = new MutationObserver(copy);
            observer.observe(source, {
                attributes: true,
                attributeFilter: ['data-lynn-theme'],
            });
        }
        setHost(el);
        return () => {
            observer?.disconnect();
            el.remove();
            setHost(null);
        };
    }, []);
    if (hostRef)
        hostRef.current = host;
    useLayoutEffect(() => {
        if (!host || !active)
            return undefined;
        const unregister = registerLayer({
            ...layerRef.current,
            trigger: () => layerRef.current.trigger?.() ?? null,
            tabReturn: () => layerRef.current.tabReturn?.() ?? null,
            dismiss: (reason) => layerRef.current.dismiss(reason),
            onSelfPointerDown: (t) => layerRef.current.onSelfPointerDown?.(t),
            escape: layerRef.current.escape,
            outside: layerRef.current.outside,
            el: () => host,
        });
        const unlock = lockPageScroll ? lockScroll() : null;
        return () => {
            unregister();
            unlock?.();
        };
    }, [host, lockPageScroll, active]);
    // `escape` / `outside` can change while open (a form becomes dirty).
    useEffect(() => {
        const entry = layers.find((l) => l.el() === host);
        if (entry) {
            entry.escape = layer.escape;
            entry.outside = layer.outside;
        }
    }, [host, layer.escape, layer.outside]);
    return (_jsxs(_Fragment, { children: [_jsx("span", { ref: anchorRef, hidden: true, "data-lynn-portal-anchor": "" }), host ? createPortal(children, host) : null] }));
}
/* ------------------------------------------------------------------ *
 * presence
 * ------------------------------------------------------------------ */
/**
 * Keeps content mounted for `exitMs` after `open` goes false so an exit
 * transition can play. `shown` flips on two frames after mount (so the enter
 * transition has a starting state) and off the instant `open` goes false.
 * Under reduced motion there is no delay either way.
 */
export function usePresence(open, exitMs = 180) {
    const [mounted, setMounted] = useState(open);
    const [shown, setShown] = useState(false);
    useEffect(() => {
        if (open) {
            setMounted(true);
            if (prefersReducedMotion()) {
                setShown(true);
                return undefined;
            }
            let second = 0;
            const first = requestAnimationFrame(() => {
                second = requestAnimationFrame(() => setShown(true));
            });
            return () => {
                cancelAnimationFrame(first);
                cancelAnimationFrame(second);
            };
        }
        setShown(false);
        if (prefersReducedMotion()) {
            setMounted(false);
            return undefined;
        }
        const timer = window.setTimeout(() => setMounted(false), exitMs);
        return () => window.clearTimeout(timer);
    }, [open, exitMs]);
    return { mounted: open || mounted, shown: open && shown };
}
/**
 * Mount inside the portaled surface. Moves focus in on mount, and returns it
 * to whatever was focused before when `open` goes false or the surface
 * unmounts.
 */
export function useFocusScope(open, containerRef, options = {}) {
    const opener = useRef(typeof document === 'undefined'
        ? null
        : document.activeElement);
    const restored = useRef(false);
    const optionsRef = useRef(options);
    optionsRef.current = options;
    const restore = useCallback(() => {
        if (restored.current)
            return;
        restored.current = true;
        const target = opener.current;
        if (target && target.isConnected && target !== document.body) {
            target.focus({ preventScroll: true });
        }
        else {
            optionsRef.current.returnFocus?.current?.focus({ preventScroll: true });
        }
    }, []);
    const ready = options.ready ?? true;
    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container || !open || !ready)
            return;
        restored.current = false;
        if (optionsRef.current.skipInitialFocus)
            return;
        const opt = optionsRef.current.initialFocus;
        const explicit = typeof opt === 'function' ? opt() : opt?.current;
        const marked = container.querySelector('[data-autofocus]');
        const body = container.querySelector('[data-lynn-focus-body]');
        const target = explicit ??
            marked ??
            (body ? getFocusable(body)[0] : null) ??
            getFocusable(container)[0] ??
            container;
        target.focus({ preventScroll: true });
    }, [open, ready, containerRef]);
    useEffect(() => {
        if (!open)
            restore();
    }, [open, restore]);
    useEffect(() => restore, [restore]);
}
const OPPOSITE = {
    top: 'bottom',
    bottom: 'top',
    left: 'right',
    right: 'left',
};
export function computePosition(anchor, size, placement, offset, pad = 8) {
    const [rawSide, rawAlign] = placement.split('-');
    const align = rawAlign ?? 'center';
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const space = {
        top: anchor.top - pad,
        bottom: vh - anchor.bottom - pad,
        left: anchor.left - pad,
        right: vw - anchor.right - pad,
    };
    let side = rawSide;
    const need = (side === 'top' || side === 'bottom' ? size.height : size.width) + offset;
    if (space[side] < need && space[OPPOSITE[side]] > space[side]) {
        side = OPPOSITE[side];
    }
    const vertical = side === 'top' || side === 'bottom';
    let x;
    let y;
    if (vertical) {
        y = side === 'top' ? anchor.top - size.height - offset : anchor.bottom + offset;
        x =
            align === 'start'
                ? anchor.left
                : align === 'end'
                    ? anchor.right - size.width
                    : anchor.left + anchor.width / 2 - size.width / 2;
    }
    else {
        x = side === 'left' ? anchor.left - size.width - offset : anchor.right + offset;
        y =
            align === 'start'
                ? anchor.top
                : align === 'end'
                    ? anchor.bottom - size.height
                    : anchor.top + anchor.height / 2 - size.height / 2;
    }
    x = Math.max(pad, Math.min(x, vw - size.width - pad));
    y = Math.max(pad, Math.min(y, vh - size.height - pad));
    const arrow = vertical
        ? anchor.left + anchor.width / 2 - x
        : anchor.top + anchor.height / 2 - y;
    const maxHeight = Math.max(120, vertical ? space[side] - offset : vh - pad * 2);
    return { x, y, side, arrow, maxHeight };
}
/**
 * Positions a `position: fixed` floating box against an anchor: flips to the
 * opposite side when there is no room, shifts along the cross axis to stay in
 * the viewport, caps its height to the room that is left, and tracks scroll,
 * resize and the box's own size changes.
 */
export function useFloating(options) {
    const { open, anchor, floatingRef, placement, offset = 8, matchWidth } = options;
    const [position, setPosition] = useState(null);
    const anchorRef = useRef(anchor);
    anchorRef.current = anchor;
    const update = useCallback(() => {
        const el = floatingRef.current;
        const a = anchorRef.current();
        if (!el || !a)
            return;
        const rect = a.getBoundingClientRect();
        if (matchWidth)
            el.style.minWidth = `${Math.round(rect.width)}px`;
        const { width, height } = el.getBoundingClientRect();
        setPosition(computePosition(rect, { width, height }, placement, offset));
    }, [floatingRef, placement, offset, matchWidth]);
    useLayoutEffect(() => {
        if (!open) {
            setPosition(null);
            return undefined;
        }
        update();
        let frame = 0;
        const schedule = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        };
        window.addEventListener('scroll', schedule, true);
        window.addEventListener('resize', schedule);
        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
        if (ro && floatingRef.current)
            ro.observe(floatingRef.current);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule, true);
            window.removeEventListener('resize', schedule);
            ro?.disconnect();
        };
    }, [open, update, floatingRef]);
    const style = position
        ? {
            left: position.x,
            top: position.y,
            maxHeight: position.maxHeight,
            ['--lynn-float-arrow']: `${position.arrow}px`,
        }
        : { left: 0, top: 0, visibility: 'hidden' };
    return { position, style, update };
}
/* ------------------------------------------------------------------ *
 * controlled / uncontrolled state
 * ------------------------------------------------------------------ */
export function useControllable(value, defaultValue, onChange) {
    const [inner, setInner] = useState(defaultValue);
    const controlled = value !== undefined;
    const current = controlled ? value : inner;
    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;
    const currentRef = useRef(current);
    currentRef.current = current;
    const set = useCallback((next) => {
        if (Object.is(next, currentRef.current))
            return;
        if (!controlled)
            setInner(next);
        onChangeRef.current?.(next);
    }, [controlled]);
    return [current, set];
}
/**
 * Sets `aria-haspopup`, `aria-expanded` and `aria-controls` on the real
 * control inside a trigger wrapper (the wrapper itself is not interactive).
 */
export function useTriggerAria(wrapRef, state) {
    const { open, popup, controls } = state;
    useEffect(() => {
        const control = wrapRef.current?.querySelector('button, a[href], input, select, textarea, [tabindex]');
        if (!control)
            return undefined;
        control.setAttribute('aria-haspopup', popup);
        control.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open && controls)
            control.setAttribute('aria-controls', controls);
        else
            control.removeAttribute('aria-controls');
        return () => {
            control.removeAttribute('aria-haspopup');
            control.removeAttribute('aria-expanded');
            control.removeAttribute('aria-controls');
        };
    }, [wrapRef, open, popup, controls]);
}
function svg(props, children) {
    const { size = 16, className } = props;
    return (_jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className: className, "aria-hidden": "true", focusable: "false", children: children }));
}
export const IconX = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M18 6l-12 12" }), _jsx("path", { d: "M6 6l12 12" })] }));
export const IconChevronRight = (p) => svg(p, _jsx("path", { d: "M9 6l6 6l-6 6" }));
export const IconChevronLeft = (p) => svg(p, _jsx("path", { d: "M15 6l-6 6l6 6" }));
export const IconArrowLeft = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M5 12h14" }), _jsx("path", { d: "M5 12l6 6" }), _jsx("path", { d: "M5 12l6 -6" })] }));
export const IconInfoCircle = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }), _jsx("path", { d: "M12 9h.01" }), _jsx("path", { d: "M11 12h1v4h1" })] }));
export const IconAlertCircle = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }), _jsx("path", { d: "M12 8v4" }), _jsx("path", { d: "M12 16h.01" })] }));
export const IconAlertTriangle = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M12 9v4" }), _jsx("path", { d: "M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z" }), _jsx("path", { d: "M12 16h.01" })] }));
export const IconCircleCheck = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }), _jsx("path", { d: "M9 12l2 2l4 -4" })] }));
export const IconExternalLink = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" }), _jsx("path", { d: "M11 13l9 -9" }), _jsx("path", { d: "M15 4h5v5" })] }));
export const IconSearch = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" }), _jsx("path", { d: "M21 21l-6 -6" })] }));
export const IconInbox = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" }), _jsx("path", { d: "M4 13h3l3 3h4l3 -3h3" })] }));
export const IconDots = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }), _jsx("path", { d: "M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }), _jsx("path", { d: "M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" })] }));
export const IconCheckSmall = (p) => svg(p, _jsx("path", { d: "M5 12l5 5l10 -10" }));
