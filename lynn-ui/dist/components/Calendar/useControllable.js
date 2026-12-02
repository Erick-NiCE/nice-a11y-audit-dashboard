import { useCallback, useRef, useState } from 'react';
/** Controlled-or-uncontrolled state. `value !== undefined` means controlled. */
export function useControllable(value, defaultValue, onChange) {
    const [inner, setInner] = useState(defaultValue);
    const controlled = value !== undefined;
    const current = controlled ? value : inner;
    const ref = useRef({ controlled, onChange });
    ref.current = { controlled, onChange };
    const set = useCallback((next) => {
        if (!ref.current.controlled)
            setInner(next);
        ref.current.onChange?.(next);
    }, []);
    return [current, set];
}
