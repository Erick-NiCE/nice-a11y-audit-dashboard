import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createElement, useId } from 'react';
import { IconChevronDown } from '../../icons/icons.js';
import { cx, useControllable } from '../Overlay/overlayKit.js';
/**
 * A titled content panel with an optional collapse.
 *
 * Header (title, description, actions), body and footer, in one bordered
 * surface. When `collapsible`, the title becomes a real button
 * (`aria-expanded`, `aria-controls`) and the body folds with a height
 * transition; the collapsed body is `inert` so nothing in it is reachable.
 * `actions` sit beside the toggle, never inside it, so they stay usable.
 *
 * Usage: group one topic of a form or settings page. Use `collapsible` for
 * secondary or advanced groups and start them closed with `defaultOpen={false}`.
 * Set `headingLevel` to fit the page's outline.
 *
 * Don't: don't nest collapsible panels more than one level, don't hide
 * required fields in a collapsed panel, and don't use it as the page
 * container; that is `PageHeader` plus layout. There is no single-open group
 * component: for a list where opening one panel closes the others, compose
 * `Panel`s with controlled `open` / `onOpenChange` state of your own.
 */
export function Panel(props) {
    const { title, description, actions, children, footer, collapsible = false, open: openProp, defaultOpen = true, onOpenChange, variant = 'outlined', headingLevel = 2, flush = false, className, style, } = props;
    const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
    const bodyId = useId();
    const expanded = !collapsible || open;
    const hasHeader = title != null || actions != null;
    const heading = title != null
        ? createElement(`h${headingLevel}`, { className: 'lynn-panel-title' }, collapsible ? (_jsxs("button", { type: "button", className: "lynn-panel-toggle", "aria-expanded": open, "aria-controls": bodyId, onClick: () => setOpen(!open), children: [_jsx("span", { className: "lynn-panel-chevron", "aria-hidden": "true", children: _jsx(IconChevronDown, { size: 16 }) }), _jsx("span", { children: title })] })) : (title))
        : null;
    // `inert` is not in React 18's DOM typings; the attribute still reaches the DOM.
    const inertProps = expanded ? {} : { inert: '' };
    return (_jsxs("section", { className: cx('lynn-panel', `lynn-panel-${variant}`, !expanded && 'lynn-panel-collapsed', className), style: style, children: [hasHeader ? (_jsxs("header", { className: "lynn-panel-header", children: [_jsxs("div", { className: "lynn-panel-heading", children: [heading, description != null ? (_jsx("p", { className: "lynn-panel-description", children: description })) : null] }), actions != null ? _jsx("div", { className: "lynn-panel-actions", children: actions }) : null] })) : null, _jsx("div", { id: bodyId, className: "lynn-panel-collapse", "data-open": expanded ? 'true' : 'false', ...inertProps, children: _jsxs("div", { className: "lynn-panel-collapse-inner", children: [_jsx("div", { className: cx('lynn-panel-body', flush && 'lynn-panel-flush'), children: children }), footer != null ? _jsx("footer", { className: "lynn-panel-footer", children: footer }) : null] }) })] }));
}
