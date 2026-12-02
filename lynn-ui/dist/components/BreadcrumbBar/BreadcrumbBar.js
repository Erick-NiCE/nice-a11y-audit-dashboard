import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Breadcrumb } from '../Breadcrumb/Breadcrumb.js';
/**
 * The bar under the header that holds the breadcrumb on the left and
 * page-level actions on the right.
 *
 * Lynn-designed from the Agentic `BreadcrumbBar`, not yet validated against
 * product designs. Actions wrap under the trail on narrow screens.
 *
 * Usage: place it as `AppShell`'s `breadcrumb`, and put the one or two page
 * actions (Ask, Share) in `actions`.
 *
 * Don't: don't use it as a page title or crowd it with more than two actions;
 * a `PageHeader` carries the title and primary actions.
 */
export function BreadcrumbBar(props) {
    const { items, actions, ariaLabel, className, style } = props;
    const classes = ['lynn-breadcrumb-bar', className].filter(Boolean).join(' ');
    return (_jsxs("div", { className: classes, style: style, children: [_jsx(Breadcrumb, { items: items, ariaLabel: ariaLabel }), actions ? _jsx("div", { className: "lynn-breadcrumb-actions", children: actions }) : null] }));
}
