import type { ReactNode, RefObject } from 'react';
export interface MenuItem {
    key: string;
    label: ReactNode;
    onSelect: () => void;
    /** Renders as a checkbox item. */
    checked?: boolean;
    disabled?: boolean;
    /** Keep the menu open after choosing (for toggles). */
    keepOpen?: boolean;
    icon?: ReactNode;
}
export declare function FloatingMenu(props: {
    anchorRef: RefObject<HTMLElement>;
    items: MenuItem[];
    onClose: () => void;
    label: string;
    align?: 'start' | 'end';
}): import("react").JSX.Element;
