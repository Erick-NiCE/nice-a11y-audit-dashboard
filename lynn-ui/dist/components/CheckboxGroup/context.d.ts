export interface CheckboxGroupContextValue {
    name: string | undefined;
    value: string[];
    toggle: (value: string, checked: boolean) => void;
    disabled: boolean;
    invalid: boolean;
}
export declare const CheckboxGroupContext: import("react").Context<CheckboxGroupContextValue | null>;
export declare const useCheckboxGroup: () => CheckboxGroupContextValue | null;
