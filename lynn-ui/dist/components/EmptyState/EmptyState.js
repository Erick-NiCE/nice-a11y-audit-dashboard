import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createElement } from 'react';
import { cx } from '../Overlay/overlayKit.js';
/**
 * The empty, no-results and error state: an icon, a title that says what is
 * missing, one sentence of help, and the next action.
 *
 * Covers Lyra's empty-state pattern and Agentic's EmptyState. Centred in its
 * container, with no fixed height: give the parent the height you want (a
 * table body, a card, a page).
 *
 * Usage: name the thing that is missing, say why in a sentence, and offer
 * the one action that fixes it (a "Clear filters" button for no-results, a
 * "Create" button for first-run, "Try again" for a failure). Match `tone` to
 * the cause and `role` to whether the state just appeared.
 *
 * Don't: don't apologise ("Sorry, nothing here"), don't stack more than two
 * actions, and don't use it for a loading state (use `Skeleton` or
 * `Spinner`). To cover a region with a state over live content, use
 * `InfoOverlay`.
 */
export function EmptyState(props) {
    const { title, description, icon, children, size = 'md', tone = 'neutral', headingLevel = 2, role = 'status', className, style, } = props;
    return (_jsxs("div", { className: cx('lynn-empty', `lynn-empty-${size}`, `lynn-empty-${tone}`, className), style: style, role: role === 'none' ? undefined : role, children: [icon != null ? (_jsx("span", { className: "lynn-empty-icon", "aria-hidden": "true", children: icon })) : null, createElement(`h${headingLevel}`, { className: 'lynn-empty-title' }, title), description != null ? _jsx("p", { className: "lynn-empty-description", children: description }) : null, children != null ? _jsx("div", { className: "lynn-empty-actions", children: children }) : null] }));
}
