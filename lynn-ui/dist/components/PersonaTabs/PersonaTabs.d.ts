import type { CSSProperties, ReactNode } from 'react';
export interface Persona {
    id: string;
    label: string;
    /** Optional leading icon node. */
    icon?: ReactNode;
    disabled?: boolean;
}
export interface PersonaTabsProps {
    personas: Persona[];
    /** Id of the selected persona. */
    value: string;
    onChange: (id: string) => void;
    /** Id of the panel these tabs control, if any. Adds `aria-controls`. */
    panelId?: string;
    /** Accessible name. Default "Persona". */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * Role or persona tabs that sit under the app header and switch the whole
 * view (for example Supervisor, Analyst, Admin).
 *
 * Lynn-designed from the Agentic `PersonaTabs`, not yet validated against
 * product designs. A real `tablist`: one tab stop, Left and Right move and
 * select, Home and End jump to the ends. The selected tab carries an
 * underline as well as brighter text.
 *
 * Usage: place it as `AppShell`'s `personaTabs`, keep it to about five
 * personas, and point `panelId` at the content region it drives.
 *
 * Don't: don't use it for in-page sections (use `Tabs` or `TabPanels`) and
 * don't pass a `value` that matches no persona, which leaves no tab stop.
 */
export declare function PersonaTabs(props: PersonaTabsProps): import("react").JSX.Element;
