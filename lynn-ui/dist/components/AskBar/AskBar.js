import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { AiIconSend, AiIconStop } from '../AiLabel/aiIcons.js';
/**
 * `lynn/ai/ask-bar`
 *
 * The Ask bar: an auto-growing textarea, an optional scope selector and a send
 * button that becomes stop while an answer streams. The ref reaches the
 * textarea.
 *
 * Usage: at the bottom of a conversation or on Home, paired with
 * `SuggestionChip`s. Enter sends, Shift+Enter adds a line, Escape while
 * streaming stops. Works controlled (`value` + `onChange`) or uncontrolled.
 *
 * Don't: enable send on empty text (it is disabled for you), or submit while
 * `streaming`: the bar blocks it and offers stop instead.
 */
export const AskBar = forwardRef(function AskBar(props, forwardedRef) {
    const { value, defaultValue = '', onChange, onSubmit, onStop, streaming = false, scopes, scope, onScopeChange, placeholder = 'Ask anything', label = 'Ask', disabled = false, maxHeight = 160, className, style, } = props;
    const [inner, setInner] = useState(defaultValue);
    const text = value ?? inner;
    const inputId = useId();
    const local = useRef(null);
    const setRef = useCallback((node) => {
        local.current = node;
        if (typeof forwardedRef === 'function')
            forwardedRef(node);
        else if (forwardedRef)
            forwardedRef.current = node;
    }, [forwardedRef]);
    const fit = useCallback(() => {
        const el = local.current;
        if (!el || el.clientWidth === 0)
            return;
        el.style.height = 'auto';
        el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
    }, [maxHeight]);
    // Refit on every edit, and again whenever the width changes (wrapping moves
    // with width, and the first layout can happen before the bar has one).
    useLayoutEffect(fit, [fit, text]);
    useEffect(() => {
        const el = local.current;
        if (!el || typeof ResizeObserver === 'undefined')
            return;
        let width = el.clientWidth;
        const ro = new ResizeObserver(() => {
            if (el.clientWidth !== width) {
                width = el.clientWidth;
                fit();
            }
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, [fit]);
    const canSend = text.trim().length > 0 && !streaming && !disabled;
    const send = () => {
        if (canSend)
            onSubmit(text);
    };
    const onKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            send();
        }
        else if (e.key === 'Escape' && streaming) {
            onStop?.();
        }
    };
    const classes = ['lynn-ai-askbar', className].filter(Boolean).join(' ');
    return (_jsxs("form", { className: classes, style: style, onSubmit: (e) => {
            e.preventDefault();
            send();
        }, children: [_jsx("label", { className: "lynn-visually-hidden", htmlFor: inputId, children: label }), _jsx("textarea", { id: inputId, ref: setRef, className: "lynn-ai-askbar-input", rows: 1, value: text, placeholder: placeholder, disabled: disabled, onChange: (e) => {
                    if (value === undefined)
                        setInner(e.target.value);
                    onChange?.(e.target.value);
                }, onKeyDown: onKeyDown }), _jsxs("div", { className: "lynn-ai-askbar-row", children: [scopes && scopes.length > 0 ? (_jsxs("label", { className: "lynn-ai-askbar-scope", children: [_jsx("span", { className: "lynn-visually-hidden", children: "Scope" }), _jsx("select", { className: "lynn-ai-askbar-select", value: scope, disabled: disabled, onChange: (e) => onScopeChange?.(e.target.value), children: scopes.map((s) => (_jsx("option", { value: s.id, children: s.label }, s.id))) })] })) : (_jsx("span", {})), streaming ? (_jsx("button", { type: "button", className: "lynn-ai-askbar-send lynn-ai-askbar-stop", "aria-label": "Stop generating", onClick: onStop, children: _jsx(AiIconStop, { size: 14 }) })) : (_jsx("button", { type: "submit", className: "lynn-ai-askbar-send", "aria-label": "Send", disabled: !canSend, children: _jsx(AiIconSend, { size: 16 }) }))] })] }));
});
