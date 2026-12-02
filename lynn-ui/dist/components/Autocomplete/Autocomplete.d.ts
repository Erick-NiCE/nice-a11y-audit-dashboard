import type { CSSProperties } from 'react';
import type { ListboxOption } from '../Select/listbox.js';
export type AutocompleteOption = ListboxOption;
export interface AutocompleteProps {
    /** Suggestions. Filtered by the text unless `filter` is `false`. */
    options: AutocompleteOption[];
    /** Controlled text. */
    value?: string;
    defaultValue?: string;
    /** Called with the text as the user types or picks. */
    onChange?: (value: string) => void;
    /** Called when a suggestion is picked (click or Enter). */
    onSelect?: (option: AutocompleteOption) => void;
    /**
     * Custom match. Pass `false` to show `options` as given, for server-side
     * search where you set `options` from `onChange` yourself.
     */
    filter?: ((option: AutocompleteOption, query: string) => boolean) | false;
    /** Show a loading row while suggestions are being fetched. */
    loading?: boolean;
    placeholder?: string;
    emptyText?: string;
    loadingText?: string;
    /** Open the list on focus, before anything is typed. */
    openOnFocus?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    name?: string;
    ariaLabel?: string;
    id?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A text input that suggests matches as you type. The text is the value: free
 * text is valid, a suggestion just fills it in.
 *
 * ARIA 1.2 combobox with list autocomplete: DOM focus stays in the input, the
 * suggestions are a `listbox`, and the highlighted one is `aria-activedescendant`.
 * ArrowDown and ArrowUp move, Enter picks the highlighted one, Escape closes the
 * list (and a second Escape clears nothing; the text is the user's). A polite
 * status line announces how many suggestions are showing.
 *
 * Usage: `<FormField label="City"><Autocomplete options={cities} value={v}
 * onChange={setV} onSelect={(o) => setId(o.value)} /></FormField>`. For async
 * search pass `filter={false}`, set `options` from `onChange`, and set `loading`.
 *
 * Don't: don't use it when only listed values are valid, that is `Select`
 * (`searchable`); the text can be anything the user typed. And don't leave
 * `emptyText` blank: an empty popup looks broken.
 */
export declare const Autocomplete: import("react").ForwardRefExoticComponent<AutocompleteProps & import("react").RefAttributes<HTMLInputElement>>;
