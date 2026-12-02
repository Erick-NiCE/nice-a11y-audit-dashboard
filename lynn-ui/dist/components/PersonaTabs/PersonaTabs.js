import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef } from 'react';
/**
 * Role or persona tabs that sit under the app header and switch the whole
 * view (for example Supervisor, Analyst, Admin).
 *
 * Lynn-designed from the Agentic `PersonaTabs`, not yet validated against
 * product designs. A real `tablist`: one tab stop, Left and Right move and
 * select, Home and End jump to the ends. The selected tab carries an
 * underline as well as brighter text.
 *
 * Usage: place it as `AppShell`'s `personaTabs`, keep it to about five
 * personas, and point `panelId` at the content region it drives.
 *
 * Don't: don't use it for in-page sections (use `Tabs` or `TabPanels`) and
 * don't pass a `value` that matches no persona, which leaves no tab stop.
 */
export function PersonaTabs(props) {
    const { personas, value, onChange, panelId, ariaLabel = 'Persona', className, style } = props;
    const listRef = useRef(null);
    const onKeyDown = (e) => {
        const enabled = personas.filter((p) => !p.disabled);
        const cur = enabled.findIndex((p) => p.id === value);
        let next = -1;
        if (e.key === 'ArrowRight')
            next = (cur + 1) % enabled.length;
        else if (e.key === 'ArrowLeft')
            next = (cur - 1 + enabled.length) % enabled.length;
        else if (e.key === 'Home')
            next = 0;
        else if (e.key === 'End')
            next = enabled.length - 1;
        if (next < 0)
            return;
        e.preventDefault();
        const target = enabled[next];
        onChange(target.id);
        listRef.current?.querySelector(`[data-persona="${CSS.escape(target.id)}"]`)?.focus();
    };
    const classes = ['lynn-persona-tabs', className].filter(Boolean).join(' ');
    return (_jsx("div", { className: classes, style: style, role: "tablist", "aria-label": ariaLabel, ref: listRef, onKeyDown: onKeyDown, children: personas.map((p) => {
            const selected = p.id === value;
            return (_jsxs("button", { type: "button", role: "tab", "data-persona": p.id, className: "lynn-persona-tab", "aria-selected": selected, "aria-controls": panelId, disabled: p.disabled, tabIndex: selected ? 0 : -1, onClick: () => onChange(p.id), children: [p.icon ? _jsx("span", { className: "lynn-persona-icon", children: p.icon }) : null, p.label] }, p.id));
        }) }));
}
