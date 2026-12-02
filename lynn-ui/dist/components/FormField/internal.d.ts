export interface FieldContextValue {
    /** id for the control (what the label's `htmlFor` points at). */
    id: string;
    /** id of the label element, for groups that use `aria-labelledby`. */
    labelId: string;
    /** space-separated ids of the help and error text that are rendered. */
    describedBy: string | undefined;
    invalid: boolean;
    required: boolean;
    disabled: boolean;
}
export declare const FieldContext: import("react").Context<FieldContextValue | null>;
/** The surrounding FormField's wiring, or `null` when the control stands alone. */
export declare function useField(): FieldContextValue | null;
export declare function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void): [T, (next: T) => void];
export declare function cx(...parts: Array<string | false | null | undefined>): string;
export declare function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>): (node: T | null) => void;
type P = {
    size?: number;
    className?: string;
};
/** Tabler `x`. */
export declare const IconX: ({ size, className }: P) => import("react").JSX.Element;
/** Tabler `minus`. */
export declare const IconMinus: ({ size, className }: P) => import("react").JSX.Element;
/** Tabler `plus`. */
export declare const IconPlus: ({ size, className }: P) => import("react").JSX.Element;
/** Tabler `upload`. */
export declare const IconUpload: ({ size, className }: P) => import("react").JSX.Element;
/** Tabler `file`. */
export declare const IconFile: ({ size, className }: P) => import("react").JSX.Element;
/** Tabler `alert-circle`. */
export declare const IconAlertCircle: ({ size, className }: P) => import("react").JSX.Element;
export {};
