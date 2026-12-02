import type { ReactNode } from 'react';
export interface ListboxOption {
    value: string;
    label: string;
    /** Muted second line. */
    description?: string;
    disabled?: boolean;
}
export declare const optionId: (listId: string, index: number) => string;
export interface ListboxProps {
    id: string;
    options: ListboxOption[];
    activeIndex: number;
    selected: string[];
    multiple?: boolean;
    onPick: (option: ListboxOption) => void;
    onActive: (index: number) => void;
    ariaLabel?: string;
    labelledBy?: string;
    /** Shown instead of options when there are none. */
    empty?: ReactNode;
    className?: string;
    placement?: 'bottom' | 'top';
}
export declare function Listbox(props: ListboxProps): import("react").JSX.Element;
/** Next enabled index from `from` in `dir`, or `from` when none. */
export declare function stepIndex(options: ListboxOption[], from: number, dir: 1 | -1): number;
export declare const firstEnabled: (options: ListboxOption[]) => number;
export declare const lastEnabled: (options: ListboxOption[]) => number;
