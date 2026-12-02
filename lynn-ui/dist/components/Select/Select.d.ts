import type { CSSProperties } from 'react';
import type { ListboxOption } from './listbox.js';
export type SelectOption = ListboxOption;
export interface SelectProps {
    options: SelectOption[];
    /** Controlled value. A string for single, a string array for `multiple`. */
    value?: string | string[] | null;
    defaultValue?: string | string[] | null;
    /** Called with the new value (string, or array when `multiple`). */
    onChange?: (value: string | string[]) => void;
    /** Allow several values. The list stays open while you pick. */
    multiple?: boolean;
    /** Adds a filter field at the top of the list. */
    searchable?: boolean;
    placeholder?: string;
    searchPlaceholder?: string;
    emptyText?: string;
    disabled?: boolean;
    invalid?: boolean;
    /** Submit the value in a form under this name. */
    name?: string;
    /** Accessible name when there is no FormField label. */
    ariaLabel?: string;
    id?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A single or multiple choice from a list, drawn as a button plus a listbox.
 *
 * Follows the ARIA select-only combobox pattern: the trigger is a
 * `role="combobox"` button that keeps focus, the popup is a `listbox`, and the
 * active option is announced through `aria-activedescendant`. Arrow keys move,
 * Home and End jump, Enter or Space picks, typing jumps to a match, Escape
 * closes and returns focus to the trigger. With `searchable` a filter field
 * takes focus inside the popup instead.
 *
 * Usage: `<FormField label="Region"><Select options={opts} value={v}
 * onChange={setV} /></FormField>`. Use it for more than about six options (fewer
 * is a `RadioGroup`) and when the user must pick from a known list. Use
 * `Autocomplete` when free text is also valid.
 *
 * Don't: don't put it in a container with `overflow: hidden` that is shorter than
 * the list, the popup is absolutely positioned and will be clipped; and don't
 * pass a `value` that is not in `options` and expect a message, the trigger just
 * shows the placeholder.
 */
export declare const Select: import("react").ForwardRefExoticComponent<SelectProps & import("react").RefAttributes<HTMLButtonElement>>;
