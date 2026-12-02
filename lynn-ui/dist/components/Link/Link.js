import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { IconExternalLink, cx } from '../Overlay/overlayKit.js';
function isExternalUrl(href) {
    if (!href || !/^https?:\/\//i.test(href))
        return false;
    if (typeof window === 'undefined')
        return true;
    try {
        return new URL(href).origin !== window.location.origin;
    }
    catch {
        return false;
    }
}
/**
 * A text link.
 *
 * A real `<a>` when it has an `href`, a real `<button>` when it only has an
 * `onClick` (an action that looks like a link), so semantics are never faked
 * with `role`. The focus ring is always visible. A disabled link drops its
 * `href` and sets `aria-disabled`. The underline is the non-colour cue, in
 * every variant.
 *
 * Usage: use `inline` inside a sentence, `standalone` for a "Read the docs"
 * line on its own, `subtle` where the link colour would fight the content.
 * Write link text that makes sense out of context ("Release notes", not
 * "click here"). External destinations get `target`, `rel`, the icon and the
 * screen-reader note for free.
 *
 * Don't: don't use `Link` for a primary action (that is `Button`), don't
 * wrap it around block content, and don't use `onClick` with a `href` to
 * fake navigation; routers should render their own anchor with `className`.
 */
export const Link = forwardRef(function Link(props, ref) {
    const { children, href, variant = 'inline', external, icon, disabled = false, target, rel, onClick, 'aria-label': ariaLabel, className, style, } = props;
    const isExternal = external ?? isExternalUrl(href);
    const classes = cx('lynn-link', `lynn-link-${variant}`, disabled && 'lynn-link-disabled', className);
    const body = (_jsxs(_Fragment, { children: [icon != null ? (_jsx("span", { className: "lynn-link-icon", "aria-hidden": "true", children: icon })) : null, _jsx("span", { className: "lynn-link-text", children: children }), isExternal ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "lynn-link-external", "aria-hidden": "true", children: _jsx(IconExternalLink, { size: 12 }) }), _jsx("span", { className: "lynn-link-sr", children: "(opens in a new tab)" })] })) : null] }));
    if (href == null && onClick != null) {
        return (_jsx("button", { ref: ref, type: "button", className: classes, style: style, disabled: disabled, onClick: onClick, "aria-label": ariaLabel, children: body }));
    }
    return (_jsx("a", { ref: ref, className: classes, style: style, href: disabled ? undefined : href, target: isExternal ? (target ?? '_blank') : target, rel: isExternal ? (rel ?? 'noopener noreferrer') : rel, onClick: disabled ? (e) => e.preventDefault() : onClick, "aria-disabled": disabled || undefined, "aria-label": ariaLabel, children: body }));
});
