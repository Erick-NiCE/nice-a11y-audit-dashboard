import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
export interface ToggleOption {
    value: string;
    /** Visible text. Omit for an icon-only option (then `ariaLabel` is required). */
    label?: ReactNode;
    icon?: ReactNode;
    /** Accessible name for an icon-only option. */
    ariaLabel?: string;
    disabled?: boolean;
}
export interface ToggleGroupProps {
    options: ToggleOption[];
    /** `single` is a segmented control (one on, like radios); `multiple` is a row of independent toggles. */
    type?: 'single' | 'multiple';
    /** Controlled value: a string for single, a string array for multiple. */
    value?: string | string[] | null;
    defaultValue?: string | string[] | null;
    /** Called with the new value (string, or array for multiple). */
    onChange?: (value: string | string[]) => void;
    /** Single only: let a click on the selected option clear it. Off by default. */
    allowEmpty?: boolean;
    size?: 'sm' | 'md';
    /** Accent of the selected segment. */
    tone?: AccentColor;
    /** Fill the container, segments share the width equally. */
    stretch?: boolean;
    disabled?: boolean;
    /** Accessible name when there is no FormField label. */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A segmented control for choosing one option, or a row of toggles for
 * choosing several. Also covers Agentic's `SegmentedToggle`.
 *
 * `single` is an ARIA radio group: one tab stop, ArrowLeft and ArrowRight move
 * AND select, Home and End jump. `multiple` is a group of `aria-pressed`
 * buttons: arrows move focus, Space or Enter toggles. Selected segments are
 * filled and carry `aria-checked` or `aria-pressed`, so the state is not just a
 * color change.
 *
 * Usage: `<ToggleGroup ariaLabel="View" options={[{value:'list',label:'List'},
 * {value:'grid',label:'Grid'}]} value={v} onChange={setV} />`. Icon-only options
 * need `ariaLabel` on each option.
 *
 * Don't: don't use it to switch panels of content, that is `Tabs` or `TabPanels`;
 * and don't give it more than about five options, it stops fitting a row.
 */
export declare function ToggleGroup(props: ToggleGroupProps): import("react").JSX.Element;
