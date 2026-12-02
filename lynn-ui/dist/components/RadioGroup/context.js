import { createContext, useContext } from 'react';
export const RadioGroupContext = createContext(null);
export const useRadioGroup = () => useContext(RadioGroupContext);
