import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef } from 'react';
import { cx, useControllable, useField } from '../FormField/internal.js';
/**
 * A segmented control for choosing one option, or a row of toggles for
 * choosing several. Also covers Agentic's `SegmentedToggle`.
 *
 * `single` is an ARIA radio group: one tab stop, ArrowLeft and ArrowRight move
 * AND select, Home and End jump. `multiple` is a group of `aria-pressed`
 * buttons: arrows move focus, Space or Enter toggles. Selected segments are
 * filled and carry `aria-checked` or `aria-pressed`, so the state is not just a
 * color change.
 *
 * Usage: `<ToggleGroup ariaLabel="View" options={[{value:'list',label:'List'},
 * {value:'grid',label:'Grid'}]} value={v} onChange={setV} />`. Icon-only options
 * need `ariaLabel` on each option.
 *
 * Don't: don't use it to switch panels of content, that is `Tabs` or `TabPanels`;
 * and don't give it more than about five options, it stops fitting a row.
 */
export function ToggleGroup(props) {
    const { options, type = 'single', value, defaultValue, onChange, allowEmpty = false, size = 'md', tone = 'blue', stretch = false, disabled, ariaLabel, className, style, } = props;
    const field = useField();
    const isDisabled = disabled ?? field?.disabled ?? false;
    const multiple = type === 'multiple';
    const toArr = (v) => v == null ? [] : Array.isArray(v) ? v : [v];
    const [current, setCurrent] = useControllable(value === undefined ? undefined : toArr(value), toArr(defaultValue), (next) => onChange?.(multiple ? next : (next[0] ?? '')));
    const rootRef = useRef(null);
    const enabled = options.filter((o) => !o.disabled);
    const focusIndex = (i) => rootRef.current?.querySelectorAll('button:not(:disabled)')[i]?.focus();
    // The roving tab stop: the selected enabled option, else the first enabled one.
    const stopValue = enabled.find((o) => current.includes(o.value))?.value ?? enabled[0]?.value;
    const choose = (opt) => {
        if (multiple) {
            setCurrent(current.includes(opt.value)
                ? current.filter((v) => v !== opt.value)
                : [...current, opt.value]);
        }
        else if (current.includes(opt.value)) {
            if (allowEmpty)
                setCurrent([]);
        }
        else {
            setCurrent([opt.value]);
        }
    };
    const onKeyDown = (event, opt) => {
        const i = enabled.findIndex((o) => o.value === opt.value);
        let target = -1;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
            target = (i + 1) % enabled.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
            target = (i - 1 + enabled.length) % enabled.length;
        else if (event.key === 'Home')
            target = 0;
        else if (event.key === 'End')
            target = enabled.length - 1;
        if (target < 0)
            return;
        event.preventDefault();
        focusIndex(target);
        if (!multiple)
            setCurrent([enabled[target].value]);
    };
    return (_jsx("div", { ref: rootRef, role: multiple ? 'group' : 'radiogroup', "aria-label": field ? undefined : ariaLabel, "aria-labelledby": field ? field.labelId : undefined, "aria-describedby": field?.describedBy, className: cx('lynn-togglegroup', `lynn-togglegroup-${size}`, `lynn-togglegroup-tone-${tone}`, stretch && 'lynn-togglegroup-stretch', className), style: style, children: options.map((opt) => {
            const on = current.includes(opt.value);
            const off = isDisabled || opt.disabled;
            return (_jsxs("button", { type: "button", role: multiple ? undefined : 'radio', "aria-checked": multiple ? undefined : on, "aria-pressed": multiple ? on : undefined, "aria-label": opt.ariaLabel, disabled: off, tabIndex: opt.value === stopValue ? 0 : -1, className: cx('lynn-togglegroup-item', on && 'lynn-togglegroup-item-on'), onClick: () => choose(opt), onKeyDown: (event) => onKeyDown(event, opt), children: [opt.icon != null ? _jsx("span", { className: "lynn-togglegroup-icon", children: opt.icon }) : null, opt.label != null ? _jsx("span", { children: opt.label }) : null] }, opt.value));
        }) }));
}
