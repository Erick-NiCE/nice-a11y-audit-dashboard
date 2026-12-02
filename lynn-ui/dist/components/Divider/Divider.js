import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from '../Overlay/overlayKit.js';
/**
 * A line that separates groups of content.
 *
 * A native `<hr>` for the plain horizontal case; a `role="separator"` element
 * for the vertical and labelled cases (an `<hr>` cannot hold a label).
 *
 * Usage: use it between groups in a toolbar, a menu-like list, or a form
 * section. `label="or"` for an alternative-paths break. Prefer spacing and
 * headings for ordinary section breaks; add a Divider where a line is the
 * clearest signal.
 *
 * Don't: don't stack a divider and a border on the same edge, and don't use
 * the label to carry information a heading should carry.
 */
export function Divider(props) {
    const { orientation = 'horizontal', label, spacing = 'md', subtle = false, decorative = false, className, style, } = props;
    const classes = cx('lynn-divider', `lynn-divider-${orientation}`, `lynn-divider-space-${spacing}`, subtle && 'lynn-divider-subtle', label != null && orientation === 'horizontal' && 'lynn-divider-labelled', className);
    if (orientation === 'horizontal' && label == null) {
        return (_jsx("hr", { className: classes, style: style, "aria-hidden": decorative || undefined }));
    }
    return (_jsx("div", { className: classes, style: style, role: decorative ? 'presentation' : 'separator', "aria-orientation": decorative ? undefined : orientation, children: orientation === 'horizontal' && label != null ? (_jsx("span", { className: "lynn-divider-label", children: label })) : null }));
}
