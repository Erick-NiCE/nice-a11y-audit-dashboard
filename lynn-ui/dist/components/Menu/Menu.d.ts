import type { CSSProperties, ReactNode } from 'react';
import type { Placement } from '../Overlay/overlayKit.js';
export interface MenuActionItem {
    type?: 'item' | 'checkbox' | 'radio';
    /** Stable id. Passed to `onSelect`. */
    id: string;
    label: ReactNode;
    /** Leading icon node. Decorative (`aria-hidden`). */
    icon?: ReactNode;
    /** Right-aligned hint such as `Cmd+K`. Display only, it binds nothing. */
    shortcut?: string;
    /** One line under the label. */
    description?: ReactNode;
    /** Stays focusable and announced, but does nothing. */
    disabled?: boolean;
    /** Destructive styling (coral). Pair it with a confirm step. */
    danger?: boolean;
    /** Renders an anchor. Selecting it follows the link. */
    href?: string;
    /** `checkbox` and `radio` items only. You own the state. */
    checked?: boolean;
    /** Keep the menu open after selecting (multi-toggle menus). */
    keepOpen?: boolean;
    onSelect?: () => void;
    /** A nested menu. The item opens it instead of selecting. */
    items?: MenuItem[];
}
export interface MenuSeparatorItem {
    type: 'separator';
}
export interface MenuLabelItem {
    type: 'label';
    label: ReactNode;
}
export type MenuItem = MenuActionItem | MenuSeparatorItem | MenuLabelItem;
export interface MenuProps {
    /** The control that opens the menu. A real `Button` or DOM element. */
    children: ReactNode;
    items: MenuItem[];
    /** Accessible name for the menu. Required when the trigger is icon-only. */
    ariaLabel?: string;
    /** Called with the item id on every selection, after the item's own handler. */
    onSelect?: (id: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Default `bottom-start`. Flips and shifts to stay in the viewport. */
    placement?: Placement;
    /** Minimum menu width in px. Default 200. */
    minWidth?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * An action menu.
 *
 * Portaled, themed and positioned with its own collision handling. Keyboard:
 * Enter, Space or Arrow Down on the trigger opens it (Arrow Up opens at the
 * last item); inside, Arrow Up and Down move (wrapping), Home and End jump,
 * typing a letter jumps to the next match, Enter or Space selects, Arrow
 * Right opens a submenu and Arrow Left closes it, Escape closes the top menu
 * and returns focus to the trigger, Tab closes everything. Items use
 * `menuitem`, `menuitemcheckbox` and `menuitemradio` with real focus, not
 * `aria-activedescendant`.
 *
 * Usage: describe the menu as data in `items`. Group related actions with a
 * `{ type: 'separator' }` and name a group with `{ type: 'label' }`. Put the
 * destructive action last, marked `danger`. Nest with an item's `items`, one
 * level is plenty. A `checkbox` or `radio` item reads its `checked` from you;
 * flip your state in `onSelect`.
 *
 * Don't: don't use it to choose a value for a form field (that is
 * `Dropdown`), for page navigation (use links), or for content that is not a
 * list of actions. Don't hide the only way to do something in a menu with no
 * visible trigger label, and give an icon-only trigger an `aria-label`.
 */
export declare function Menu(props: MenuProps): import("react").JSX.Element;
