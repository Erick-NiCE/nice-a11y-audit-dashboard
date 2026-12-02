import type { CSSProperties, ReactNode } from 'react';
import type { AccentColor } from '../../tokens/tokens.js';
export interface ChipItem {
    value: string;
    label: string;
    icon?: ReactNode;
    disabled?: boolean;
    /** Mark this one as invalid (a recipient that failed validation). */
    invalid?: boolean;
}
export interface ChipGroupProps {
    items: ChipItem[];
    /** `none` static tags, `single` pick one, `multiple` pick any (a filter row). */
    selectionMode?: 'none' | 'single' | 'multiple';
    /** Controlled selected values. */
    value?: string[];
    defaultValue?: string[];
    onChange?: (value: string[]) => void;
    /** Adds an x to each chip. Called with the value to remove; you own the `items` array. */
    onRemove?: (value: string) => void;
    /** Adds a "Clear all" button after the chips. */
    onClearAll?: () => void;
    /** Collapse to this many chips with a "+N more" toggle. */
    maxVisible?: number;
    tone?: AccentColor;
    size?: 'sm' | 'md';
    disabled?: boolean;
    /** Accessible name when there is no FormField label. */
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A wrapping set of Chips with selection, removal and overflow handled once.
 *
 * Renders `role="group"`. Filter use: `selectionMode="multiple"`. Tags or
 * recipients: `onRemove` (plus `onClearAll`). When a chip is removed, focus moves
 * to the next chip, then the previous, then the group itself, so keyboard users
 * never land on `<body>`. A polite live region announces removals.
 *
 * Usage: `<ChipGroup ariaLabel="Filters" items={items} selectionMode="multiple"
 * value={v} onChange={setV} />`. With `maxVisible` the remainder collapses behind
 * a `+N more` button (`aria-expanded`).
 *
 * Don't: don't mix `selectionMode` with `onRemove` on the same group unless you
 * mean selectable-and-deletable chips; and don't mutate `items` inside `onRemove`
 * without also dropping the value from `value`, it stays selected in the data.
 */
export declare function ChipGroup(props: ChipGroupProps): import("react").JSX.Element;
