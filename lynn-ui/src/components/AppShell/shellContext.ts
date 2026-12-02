import { createContext, useContext } from 'react';

/** Internal: lets TopNav and Sidebar cooperate with the AppShell they sit in. */
export interface AppShellContextValue {
  /** True when the rail is shown as an off-canvas drawer (narrow viewports). */
  drawer: boolean;
  /** Drawer is currently open. */
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Rail is collapsed to icons (wide viewports). */
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  /** Id of the rail element, for aria-controls. */
  railId: string;
}

export const AppShellContext = createContext<AppShellContextValue | null>(null);

export function useAppShell(): AppShellContextValue | null {
  return useContext(AppShellContext);
}
