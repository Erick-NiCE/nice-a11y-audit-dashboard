import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { cx, mergeRefs, useControllable, useField } from '../FormField/internal.js';
import { Listbox, firstEnabled, lastEnabled, optionId, stepIndex } from '../Select/listbox.js';
const defaultFilter = (option, query) => option.label.toLowerCase().includes(query.trim().toLowerCase());
/**
 * A text input that suggests matches as you type. The text is the value: free
 * text is valid, a suggestion just fills it in.
 *
 * ARIA 1.2 combobox with list autocomplete: DOM focus stays in the input, the
 * suggestions are a `listbox`, and the highlighted one is `aria-activedescendant`.
 * ArrowDown and ArrowUp move, Enter picks the highlighted one, Escape closes the
 * list (and a second Escape clears nothing; the text is the user's). A polite
 * status line announces how many suggestions are showing.
 *
 * Usage: `<FormField label="City"><Autocomplete options={cities} value={v}
 * onChange={setV} onSelect={(o) => setId(o.value)} /></FormField>`. For async
 * search pass `filter={false}`, set `options` from `onChange`, and set `loading`.
 *
 * Don't: don't use it when only listed values are valid, that is `Select`
 * (`searchable`); the text can be anything the user typed. And don't leave
 * `emptyText` blank: an empty popup looks broken.
 */
export const Autocomplete = forwardRef(function Autocomplete(props, ref) {
    const { options, value, defaultValue = '', onChange, onSelect, filter, loading = false, placeholder, emptyText = 'No matches', loadingText = 'Loading', openOnFocus = false, disabled, invalid, name, ariaLabel, id, className, style, } = props;
    const field = useField();
    const generated = useId();
    const inputId = id ?? field?.id ?? generated;
    const listId = `${inputId}-list`;
    const isDisabled = disabled ?? field?.disabled ?? false;
    const isInvalid = invalid ?? field?.invalid ?? false;
    const [text, setText] = useControllable(value, defaultValue, onChange);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);
    const rootRef = useRef(null);
    const inputRef = useRef(null);
    const visible = filter === false
        ? options
        : text.trim() === ''
            ? options
            : options.filter((o) => (filter ?? defaultFilter)(o, text));
    const showList = open && !isDisabled;
    const hasContent = visible.length > 0 || loading || text.trim() !== '';
    const expanded = showList && hasContent;
    useEffect(() => {
        if (!open)
            return;
        const onDown = (event) => {
            const root = rootRef.current;
            if (root && event.target instanceof Node && !root.contains(event.target))
                setOpen(false);
        };
        document.addEventListener('mousedown', onDown);
        return () => document.removeEventListener('mousedown', onDown);
    }, [open]);
    const pick = (option) => {
        setText(option.label);
        onSelect?.(option);
        setOpen(false);
        setActive(-1);
        inputRef.current?.focus();
    };
    const onKeyDown = (event) => {
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                if (!open)
                    setOpen(true);
                setActive(active < 0 ? firstEnabled(visible) : stepIndex(visible, active, 1));
                break;
            case 'ArrowUp':
                event.preventDefault();
                if (!open)
                    setOpen(true);
                setActive(active <= 0 ? lastEnabled(visible) : stepIndex(visible, active, -1));
                break;
            case 'Enter':
                if (expanded && visible[active]) {
                    event.preventDefault();
                    pick(visible[active]);
                }
                break;
            case 'Escape':
                if (expanded) {
                    event.preventDefault();
                    setOpen(false);
                    setActive(-1);
                }
                break;
            case 'Tab':
                setOpen(false);
                break;
        }
    };
    const status = loading
        ? loadingText
        : expanded && text.trim() !== ''
            ? visible.length === 0
                ? emptyText
                : `${visible.length} ${visible.length === 1 ? 'suggestion' : 'suggestions'}`
            : '';
    return (_jsxs("div", { ref: rootRef, className: cx('lynn-autocomplete', className), style: style, children: [_jsx("div", { className: cx('lynn-control', isInvalid && 'lynn-control-invalid', isDisabled && 'lynn-control-disabled'), children: _jsx("input", { ref: mergeRefs(ref, inputRef), id: inputId, name: name, type: "text", role: "combobox", className: "lynn-control-native", autoComplete: "off", "aria-autocomplete": "list", "aria-expanded": expanded, "aria-controls": expanded ? listId : undefined, "aria-activedescendant": expanded && active >= 0 && visible[active] ? optionId(listId, active) : undefined, "aria-label": field ? undefined : ariaLabel, "aria-describedby": field?.describedBy, "aria-invalid": isInvalid || undefined, "aria-required": field?.required || undefined, placeholder: placeholder, disabled: isDisabled, value: text, onChange: (event) => {
                        setText(event.target.value);
                        setOpen(true);
                        setActive(-1);
                    }, onFocus: () => {
                        if (openOnFocus)
                            setOpen(true);
                    }, onKeyDown: onKeyDown }) }), expanded ? (_jsx("div", { className: "lynn-select-popup lynn-select-popup-bottom", children: loading && visible.length === 0 ? (_jsx("p", { className: "lynn-listbox-empty", role: "presentation", children: loadingText })) : (_jsx(Listbox, { id: listId, options: visible, activeIndex: active, selected: [], onPick: pick, onActive: setActive, ariaLabel: ariaLabel ?? 'Suggestions', empty: emptyText })) })) : null, _jsx("span", { className: "lynn-visually-hidden", role: "status", "aria-live": "polite", children: status })] }));
});
