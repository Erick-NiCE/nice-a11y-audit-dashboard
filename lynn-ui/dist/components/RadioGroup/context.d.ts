export interface RadioGroupContextValue {
    name: string;
    value: string | null;
    select: (value: string) => void;
    disabled: boolean;
    invalid: boolean;
    required: boolean;
}
export declare const RadioGroupContext: import("react").Context<RadioGroupContextValue | null>;
export declare const useRadioGroup: () => RadioGroupContextValue | null;
