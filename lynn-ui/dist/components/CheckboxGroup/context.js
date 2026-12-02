import { createContext, useContext } from 'react';
export const CheckboxGroupContext = createContext(null);
export const useCheckboxGroup = () => useContext(CheckboxGroupContext);
