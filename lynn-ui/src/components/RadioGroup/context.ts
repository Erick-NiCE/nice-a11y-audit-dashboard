import { createContext, useContext } from 'react';

export interface RadioGroupContextValue {
  name: string;
  value: string | null;
  select: (value: string) => void;
  disabled: boolean;
  invalid: boolean;
  required: boolean;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);
export const useRadioGroup = () => useContext(RadioGroupContext);
