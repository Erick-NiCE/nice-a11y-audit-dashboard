import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { cx, IconX } from '../FormField/internal.js';
/**
 * A compact token: a static tag, a selectable filter, a removable value, or both.
 *
 * Three real shapes: with no handlers it is a plain `<span>`; with
 * `onSelectedChange` the text becomes a toggle `<button aria-pressed>`; with
 * `onRemove` a separate named x button is appended. Selected chips show a check
 * as well as the fill, so state is not color alone.
 *
 * Usage: filters are `onSelectedChange` plus `selected`; recipients and tags are
 * `onRemove`. Prefer `ChipGroup` when there are several, it adds the group
 * semantics, single or multiple selection and focus hand-off after a removal.
 *
 * Don't: don't use a chip as a primary action (that is `Button`) or for status
 * (that is `Badge`). Don't make the remove button the only way to delete, offer
 * Backspace or a "clear all" in the surrounding UI too.
 */
export const Chip = forwardRef(function Chip(props, ref) {
    const { children, icon, onSelectedChange, selected = false, onRemove, removeLabel, tone = 'blue', size = 'md', disabled = false, invalid = false, className, style, } = props;
    const selectable = onSelectedChange != null;
    const label = removeLabel ?? (typeof children === 'string' ? `Remove ${children}` : 'Remove');
    const content = (_jsxs(_Fragment, { children: [selectable && selected ? (_jsx("span", { className: "lynn-chip-check", "aria-hidden": "true", children: _jsx("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", children: _jsx("path", { d: "M5 12l5 5l10 -10" }) }) })) : icon != null ? (_jsx("span", { className: "lynn-chip-icon", children: icon })) : null, _jsx("span", { className: "lynn-chip-text", children: children })] }));
    return (_jsxs("span", { ref: ref, className: cx('lynn-chip', `lynn-chip-${size}`, `lynn-chip-tone-${tone}`, selectable && 'lynn-chip-selectable', selected && 'lynn-chip-selected', onRemove && 'lynn-chip-removable', invalid && 'lynn-chip-invalid', disabled && 'lynn-chip-disabled', className), style: style, children: [selectable ? (_jsx("button", { type: "button", className: "lynn-chip-main", "aria-pressed": selected, disabled: disabled, onClick: () => onSelectedChange(!selected), children: content })) : (_jsx("span", { className: "lynn-chip-main lynn-chip-static", children: content })), onRemove ? (_jsx("button", { type: "button", className: "lynn-chip-remove", "aria-label": label, disabled: disabled, onClick: onRemove, children: _jsx(IconX, { size: 12 }) })) : null] }));
});
