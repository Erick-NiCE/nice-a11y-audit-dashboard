import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
export interface ChipProps {
    /** The chip text. */
    children: ReactNode;
    /** Leading icon. */
    icon?: ReactNode;
    /**
     * Makes the chip a toggle button (`aria-pressed`). Pass `selected` with it.
     * Omit for a static label.
     */
    onSelectedChange?: (selected: boolean) => void;
    selected?: boolean;
    /** Shows an x button. Called when it is activated. */
    onRemove?: () => void;
    /** Label for the remove button. Defaults to "Remove <text>" when `children` is a string. */
    removeLabel?: string;
    /** Accent of the selected state and of the dot on a static chip. */
    tone?: AccentColor;
    size?: 'sm' | 'md';
    disabled?: boolean;
    /** Coral outline for an invalid tag (a bad email in a recipient list). */
    invalid?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * A compact token: a static tag, a selectable filter, a removable value, or both.
 *
 * Three real shapes: with no handlers it is a plain `<span>`; with
 * `onSelectedChange` the text becomes a toggle `<button aria-pressed>`; with
 * `onRemove` a separate named x button is appended. Selected chips show a check
 * as well as the fill, so state is not color alone.
 *
 * Usage: filters are `onSelectedChange` plus `selected`; recipients and tags are
 * `onRemove`. Prefer `ChipGroup` when there are several, it adds the group
 * semantics, single or multiple selection and focus hand-off after a removal.
 *
 * Don't: don't use a chip as a primary action (that is `Button`) or for status
 * (that is `Badge`). Don't make the remove button the only way to delete, offer
 * Backspace or a "clear all" in the surrounding UI too.
 */
export declare const Chip: import("react").ForwardRefExoticComponent<ChipProps & import("react").RefAttributes<HTMLSpanElement>>;
