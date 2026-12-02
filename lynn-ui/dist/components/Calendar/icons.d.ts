/**
 * Tabler outline icons (24x24, stroke 2) the datetime group needs that the
 * shared set does not have. Internal: not exported from the package, so the
 * integrator can fold them into `icons.tsx` later without a breaking change.
 */
import type { CSSProperties } from 'react';
interface P {
    size?: number;
    className?: string;
    style?: CSSProperties;
}
export declare const CalendarIcon: (p: P) => import("react").JSX.Element;
export declare const ClockIcon: (p: P) => import("react").JSX.Element;
export declare const ChevronLeftIcon: (p: P) => import("react").JSX.Element;
export declare const ChevronRightIcon: (p: P) => import("react").JSX.Element;
export declare const ChevronsLeftIcon: (p: P) => import("react").JSX.Element;
export declare const ChevronsRightIcon: (p: P) => import("react").JSX.Element;
export declare const XIcon: (p: P) => import("react").JSX.Element;
export declare const PlusIcon: (p: P) => import("react").JSX.Element;
export declare const TrashIcon: (p: P) => import("react").JSX.Element;
export declare const FolderPlusIcon: (p: P) => import("react").JSX.Element;
export declare const FolderIcon: (p: P) => import("react").JSX.Element;
export declare const CheckIcon: (p: P) => import("react").JSX.Element;
export declare const SearchIcon: (p: P) => import("react").JSX.Element;
export {};
