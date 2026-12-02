import { jsx as _jsx } from "react/jsx-runtime";
import { useId } from 'react';
import { cx, useControllable, useField } from '../FormField/internal.js';
import { CheckboxGroupContext } from './context.js';
/**
 * A set of Checkboxes that share one array value.
 *
 * Renders `role="group"` named by the FormField label (or `ariaLabel`), so a
 * screen reader announces the set once and each box inside it by its own label.
 * Each child `Checkbox` reads its checked state and disabled/invalid flags from
 * the group, so the children stay one line each.
 *
 * Usage: `<FormField group label="Notify me by"><CheckboxGroup value={v}
 * onChange={setV}><Checkbox value="email" label="Email" />...</CheckboxGroup>
 * </FormField>`. A "select all" parent goes outside the group and sets
 * `indeterminate` from the array's length.
 *
 * Don't: don't give children `checked` or `onChange` inside a group, the group
 * ignores them; and don't use it for a single yes/no, that is one `Checkbox`.
 */
export function CheckboxGroup(props) {
    const { children, value, defaultValue = [], onChange, name, orientation = 'vertical', disabled, invalid, ariaLabel, className, style, } = props;
    const field = useField();
    const generatedName = useId();
    const [current, setCurrent] = useControllable(value, defaultValue, onChange);
    const ctx = {
        name: name ?? generatedName,
        value: current,
        toggle: (v, checked) => setCurrent(checked ? [...current.filter((x) => x !== v), v] : current.filter((x) => x !== v)),
        disabled: disabled ?? field?.disabled ?? false,
        invalid: invalid ?? field?.invalid ?? false,
    };
    return (_jsx(CheckboxGroupContext.Provider, { value: ctx, children: _jsx("div", { role: "group", className: cx('lynn-checkbox-group', `lynn-checkbox-group-${orientation}`, className), style: style, "aria-label": field ? undefined : ariaLabel, "aria-labelledby": field ? field.labelId : undefined, "aria-describedby": field?.describedBy, children: children }) }));
}
