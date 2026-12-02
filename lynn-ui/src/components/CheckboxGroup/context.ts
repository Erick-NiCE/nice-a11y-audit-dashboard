import { createContext, useContext } from 'react';

export interface CheckboxGroupContextValue {
  name: string | undefined;
  value: string[];
  toggle: (value: string, checked: boolean) => void;
  disabled: boolean;
  invalid: boolean;
}

export const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null);
export const useCheckboxGroup = () => useContext(CheckboxGroupContext);
