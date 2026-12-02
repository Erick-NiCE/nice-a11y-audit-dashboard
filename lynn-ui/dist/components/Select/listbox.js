import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Internal listbox popup shared by Select and Autocomplete. Not exported from
 * the package. Focus never moves into it: the owner (a button or an input)
 * keeps focus and points `aria-activedescendant` at the active option's id.
 */
import { useEffect, useRef } from 'react';
import { IconCheck } from '../../icons/icons.js';
import { cx } from '../FormField/internal.js';
export const optionId = (listId, index) => `${listId}-opt-${index}`;
export function Listbox(props) {
    const { id, options, activeIndex, selected, multiple, onPick, onActive, ariaLabel, labelledBy, empty, className, placement = 'bottom', } = props;
    const ref = useRef(null);
    useEffect(() => {
        const node = ref.current?.querySelector(`#${CSS.escape(optionId(id, activeIndex))}`);
        node?.scrollIntoView?.({ block: 'nearest' });
    }, [activeIndex, id]);
    return (_jsx("div", { className: cx('lynn-listbox', `lynn-listbox-${placement}`, className), children: options.length === 0 ? (_jsx("p", { className: "lynn-listbox-empty", children: empty })) : (_jsx("ul", { ref: ref, id: id, role: "listbox", className: "lynn-listbox-list", "aria-label": ariaLabel, "aria-labelledby": labelledBy, "aria-multiselectable": multiple || undefined, children: options.map((option, index) => {
                const isSelected = selected.includes(option.value);
                return (_jsxs("li", { id: optionId(id, index), role: "option", "aria-selected": isSelected, "aria-disabled": option.disabled || undefined, className: cx('lynn-listbox-option', index === activeIndex && 'lynn-listbox-option-active', isSelected && 'lynn-listbox-option-selected', option.disabled && 'lynn-listbox-option-disabled'), 
                    // mousedown + preventDefault: the owner keeps focus.
                    onMouseDown: (event) => event.preventDefault(), onClick: () => {
                        if (!option.disabled)
                            onPick(option);
                    }, onMouseMove: () => {
                        if (!option.disabled && index !== activeIndex)
                            onActive(index);
                    }, children: [_jsx("span", { className: "lynn-listbox-mark", "aria-hidden": "true", children: isSelected ? _jsx(IconCheck, { size: 14 }) : null }), _jsxs("span", { className: "lynn-listbox-text", children: [_jsx("span", { className: "lynn-listbox-label", children: option.label }), option.description != null ? (_jsx("span", { className: "lynn-listbox-desc", children: option.description })) : null] })] }, option.value));
            }) })) }));
}
/** Next enabled index from `from` in `dir`, or `from` when none. */
export function stepIndex(options, from, dir) {
    const n = options.length;
    if (n === 0)
        return -1;
    let i = from;
    for (let tries = 0; tries < n; tries++) {
        i = i + dir;
        if (i < 0 || i >= n) {
            return from;
        }
        if (!options[i].disabled)
            return i;
    }
    return from;
}
export const firstEnabled = (options) => options.findIndex((o) => !o.disabled);
export const lastEnabled = (options) => {
    for (let i = options.length - 1; i >= 0; i--)
        if (!options[i].disabled)
            return i;
    return -1;
};
