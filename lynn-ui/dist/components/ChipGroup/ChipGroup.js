import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { Chip } from '../Chip/Chip.js';
import { cx, useControllable, useField } from '../FormField/internal.js';
/**
 * A wrapping set of Chips with selection, removal and overflow handled once.
 *
 * Renders `role="group"`. Filter use: `selectionMode="multiple"`. Tags or
 * recipients: `onRemove` (plus `onClearAll`). When a chip is removed, focus moves
 * to the next chip, then the previous, then the group itself, so keyboard users
 * never land on `<body>`. A polite live region announces removals.
 *
 * Usage: `<ChipGroup ariaLabel="Filters" items={items} selectionMode="multiple"
 * value={v} onChange={setV} />`. With `maxVisible` the remainder collapses behind
 * a `+N more` button (`aria-expanded`).
 *
 * Don't: don't mix `selectionMode` with `onRemove` on the same group unless you
 * mean selectable-and-deletable chips; and don't mutate `items` inside `onRemove`
 * without also dropping the value from `value`, it stays selected in the data.
 */
export function ChipGroup(props) {
    const { items, selectionMode = 'none', value, defaultValue = [], onChange, onRemove, onClearAll, maxVisible, tone = 'blue', size = 'md', disabled, ariaLabel, className, style, } = props;
    const field = useField();
    const isDisabled = disabled ?? field?.disabled ?? false;
    const [selected, setSelected] = useControllable(value, defaultValue, onChange);
    const [expanded, setExpanded] = useState(false);
    const [announce, setAnnounce] = useState('');
    const rootRef = useRef(null);
    const collapsed = maxVisible != null && !expanded && items.length > maxVisible;
    const shown = collapsed ? items.slice(0, maxVisible) : items;
    const hidden = items.length - shown.length;
    const toggle = (v, on) => {
        if (selectionMode === 'single')
            setSelected(on ? [v] : []);
        else
            setSelected(on ? [...selected.filter((x) => x !== v), v] : selected.filter((x) => x !== v));
    };
    const remove = (item, index) => {
        setAnnounce(`${item.label} removed`);
        onRemove?.(item.value);
        // After the parent re-renders, hand focus to a neighbour.
        window.setTimeout(() => {
            const root = rootRef.current;
            if (!root)
                return;
            const mains = [...root.querySelectorAll('.lynn-chip')].map((chip) => chip.querySelector('button:not(:disabled)'));
            (mains[index] ?? mains[index - 1] ?? root)?.focus();
        }, 0);
    };
    return (_jsxs("div", { ref: rootRef, role: "group", tabIndex: -1, "aria-label": field ? undefined : ariaLabel, "aria-labelledby": field ? field.labelId : undefined, "aria-describedby": field?.describedBy, className: cx('lynn-chipgroup', className), style: style, children: [shown.map((item, index) => (_jsx(Chip, { icon: item.icon, tone: tone, size: size, invalid: item.invalid, disabled: isDisabled || item.disabled, selected: selectionMode !== 'none' ? selected.includes(item.value) : undefined, onSelectedChange: selectionMode !== 'none' ? (on) => toggle(item.value, on) : undefined, onRemove: onRemove ? () => remove(item, index) : undefined, children: item.label }, item.value))), hidden > 0 || (maxVisible != null && expanded && items.length > maxVisible) ? (_jsx("button", { type: "button", className: "lynn-chipgroup-more", "aria-expanded": expanded, onClick: () => setExpanded((on) => !on), children: expanded ? 'Show less' : `+${hidden} more` })) : null, onClearAll && items.length > 0 ? (_jsx("button", { type: "button", className: "lynn-chipgroup-more", disabled: isDisabled, onClick: onClearAll, children: "Clear all" })) : null, _jsx("span", { className: "lynn-visually-hidden", "aria-live": "polite", children: announce })] }));
}
