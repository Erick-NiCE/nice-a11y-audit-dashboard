import { createContext, useContext } from 'react';
export const AppShellContext = createContext(null);
export function useAppShell() {
    return useContext(AppShellContext);
}
