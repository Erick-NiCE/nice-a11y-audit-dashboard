import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createElement } from 'react';
import { IconArrowLeft, cx } from '../Overlay/overlayKit.js';
/**
 * The top of a page: back link, title, status badges, description, actions.
 *
 * The title is a real heading (level 1 by default), the header is a plain
 * `<header>`, and on narrow screens the actions wrap under the title instead
 * of squeezing it. The back control names its destination in text rather than
 * relying on an arrow icon.
 *
 * Usage: one per page. Put the single most important action first in
 * `actions` as the primary `Button`. Use `back` for a detail page reached
 * from a list, or `breadcrumb` when the hierarchy is deeper than one level.
 * Pass tabs as `children` so they hang off the same block.
 *
 * Don't: don't use two `PageHeader`s on one page, don't put more than three
 * actions in `actions` (move the rest into a `Menu`), and don't put the
 * title in `description`. For a card or section title use `Panel`.
 */
export function PageHeader(props) {
    const { title, description, back, breadcrumb, meta, actions, children, headingLevel = 1, divider = false, className, style, } = props;
    const backNode = back != null && breadcrumb == null ? (back.href != null ? (_jsxs("a", { className: "lynn-pageheader-back", href: back.href, onClick: back.onClick, children: [_jsx(IconArrowLeft, { size: 14 }), _jsx("span", { children: back.label })] })) : (_jsxs("button", { type: "button", className: "lynn-pageheader-back", onClick: back.onClick, children: [_jsx(IconArrowLeft, { size: 14 }), _jsx("span", { children: back.label })] }))) : null;
    return (_jsxs("header", { className: cx('lynn-pageheader', divider && 'lynn-pageheader-divider', className), style: style, children: [breadcrumb != null ? _jsx("div", { className: "lynn-pageheader-crumb", children: breadcrumb }) : null, backNode, _jsxs("div", { className: "lynn-pageheader-row", children: [_jsxs("div", { className: "lynn-pageheader-main", children: [_jsxs("div", { className: "lynn-pageheader-titlerow", children: [createElement(`h${headingLevel}`, { className: 'lynn-pageheader-title' }, title), meta != null ? _jsx("div", { className: "lynn-pageheader-meta", children: meta }) : null] }), description != null ? (_jsx("p", { className: "lynn-pageheader-description", children: description })) : null] }), actions != null ? _jsx("div", { className: "lynn-pageheader-actions", children: actions }) : null] }), children != null ? _jsx("div", { className: "lynn-pageheader-extra", children: children }) : null] }));
}
