import type { RefObject } from 'react';
/**
 * Internal open/close + placement behavior shared by the datetime pickers.
 * Closes on outside pointer-down and Escape (returning focus to the trigger),
 * and flips above the field when there is no room below.
 */
export declare function useFieldPopover(rootRef: RefObject<HTMLElement>, focusTrigger: () => void): {
    open: boolean;
    setOpen: (next: boolean) => void;
    placement: "above" | "below";
    popRef: RefObject<HTMLDivElement>;
};
