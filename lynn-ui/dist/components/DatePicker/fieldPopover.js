import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
/**
 * Internal open/close + placement behavior shared by the datetime pickers.
 * Closes on outside pointer-down and Escape (returning focus to the trigger),
 * and flips above the field when there is no room below.
 */
export function useFieldPopover(rootRef, focusTrigger) {
    const [open, setOpenState] = useState(false);
    const [placement, setPlacement] = useState('below');
    const popRef = useRef(null);
    const setOpen = useCallback((next) => {
        if (next && rootRef.current) {
            const rect = rootRef.current.getBoundingClientRect();
            const need = 360;
            const below = window.innerHeight - rect.bottom;
            setPlacement(below < need && rect.top > below ? 'above' : 'below');
        }
        setOpenState(next);
    }, [rootRef]);
    // Keep the popover inside the viewport horizontally (phones, right-edge fields).
    useLayoutEffect(() => {
        const el = popRef.current;
        if (!open || !el)
            return;
        el.style.left = '';
        const rect = el.getBoundingClientRect();
        const over = rect.right - (window.innerWidth - 8);
        if (over > 0)
            el.style.left = `${-Math.min(over, Math.max(0, rect.left - 8))}px`;
    }, [open]);
    useEffect(() => {
        if (!open)
            return;
        const onDown = (event) => {
            if (rootRef.current && !rootRef.current.contains(event.target))
                setOpenState(false);
        };
        const onKey = (event) => {
            if (event.key === 'Escape') {
                event.stopPropagation();
                setOpenState(false);
                focusTrigger();
            }
        };
        document.addEventListener('pointerdown', onDown);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [open, rootRef, focusTrigger]);
    return { open, setOpen, placement, popRef };
}
