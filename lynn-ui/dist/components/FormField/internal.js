import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Internal helpers shared by the inputs group. Not exported from the package.
 */
import { createContext, useCallback, useContext, useRef, useState } from 'react';
export const FieldContext = createContext(null);
/** The surrounding FormField's wiring, or `null` when the control stands alone. */
export function useField() {
    return useContext(FieldContext);
}
/* ---------- controlled / uncontrolled state ---------- */
export function useControllable(value, defaultValue, onChange) {
    const [inner, setInner] = useState(defaultValue);
    const controlled = value !== undefined;
    const current = controlled ? value : inner;
    const latest = useRef({ controlled, onChange });
    latest.current = { controlled, onChange };
    const set = useCallback((next) => {
        if (!latest.current.controlled)
            setInner(next);
        latest.current.onChange?.(next);
    }, []);
    return [current, set];
}
export function cx(...parts) {
    return parts.filter(Boolean).join(' ');
}
export function mergeRefs(...refs) {
    return (node) => {
        for (const ref of refs) {
            if (typeof ref === 'function')
                ref(node);
            else if (ref)
                ref.current = node;
        }
    };
}
function t(size = 16, className) {
    return {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className,
        'aria-hidden': true,
    };
}
/** Tabler `x`. */
export const IconX = ({ size, className }) => (_jsxs("svg", { ...t(size, className), children: [_jsx("path", { d: "M18 6l-12 12" }), _jsx("path", { d: "M6 6l12 12" })] }));
/** Tabler `minus`. */
export const IconMinus = ({ size, className }) => (_jsx("svg", { ...t(size, className), children: _jsx("path", { d: "M5 12l14 0" }) }));
/** Tabler `plus`. */
export const IconPlus = ({ size, className }) => (_jsxs("svg", { ...t(size, className), children: [_jsx("path", { d: "M12 5l0 14" }), _jsx("path", { d: "M5 12l14 0" })] }));
/** Tabler `upload`. */
export const IconUpload = ({ size, className }) => (_jsxs("svg", { ...t(size, className), children: [_jsx("path", { d: "M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" }), _jsx("path", { d: "M7 9l5 -5l5 5" }), _jsx("path", { d: "M12 4l0 12" })] }));
/** Tabler `file`. */
export const IconFile = ({ size, className }) => (_jsxs("svg", { ...t(size, className), children: [_jsx("path", { d: "M14 3v4a1 1 0 0 0 1 1h4" }), _jsx("path", { d: "M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" })] }));
/** Tabler `alert-circle`. */
export const IconAlertCircle = ({ size, className }) => (_jsxs("svg", { ...t(size, className), children: [_jsx("path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" }), _jsx("path", { d: "M12 8v4" }), _jsx("path", { d: "M12 16h.01" })] }));
