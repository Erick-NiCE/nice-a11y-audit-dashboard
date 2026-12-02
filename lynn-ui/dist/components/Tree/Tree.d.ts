import type { CSSProperties, ReactNode } from 'react';
export interface TreeNode {
    /** Unique across the whole tree. */
    id: string;
    /** Plain text; also what type-ahead matches against. */
    label: string;
    /** Leading icon node. Decorative, so it is hidden from assistive tech. */
    icon?: ReactNode;
    /** Child nodes. Presence (even empty) makes it a branch. */
    children?: TreeNode[];
    /** Focusable but not selectable. */
    disabled?: boolean;
}
export interface TreeProps {
    nodes: TreeNode[];
    /** Accessible name of the tree. One of `aria-label` or `aria-labelledby` is required. */
    'aria-label'?: string;
    'aria-labelledby'?: string;
    /** `none` makes it a navigation-only outline. */
    selectionMode?: 'single' | 'multiple' | 'none';
    /** Selected ids. Controlled when provided. */
    selected?: string[];
    defaultSelected?: string[];
    onSelectedChange?: (ids: string[]) => void;
    /** Expanded branch ids. Controlled when provided. */
    expanded?: string[];
    defaultExpanded?: string[];
    onExpandedChange?: (ids: string[]) => void;
    /** Fired on Enter or double click of a node. */
    onActivate?: (node: TreeNode) => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * An expandable, selectable tree view.
 *
 * Follows the WAI-ARIA tree pattern: `role="tree"` with `treeitem` rows and
 * `group` children, roving tabindex (one row in the tab order), and the
 * standard keys. Up and Down move through visible rows; Right opens a branch
 * or steps into its first child; Left closes a branch or steps to the parent;
 * Home and End jump to the first and last visible row; Enter activates; Space
 * selects; `*` opens every branch at the current level; typing a letter jumps
 * to the next row starting with it.
 *
 * Usage: pass `nodes` as nested `{ id, label, children }`. Ids must be unique
 * across the whole tree. Selection and expansion are each controlled or
 * uncontrolled (`selected`/`defaultSelected`, `expanded`/`defaultExpanded`).
 * `selectionMode="multiple"` toggles on click and Space; a selected row also
 * shows a check, so selection is never color alone. Use a `DataTable` for
 * tabular data and `Accordion` for a handful of flat sections.
 *
 * Don't: don't reuse an id in two branches, expansion and focus key off it.
 * Don't nest interactive controls inside `label`, it is plain text by design.
 * Don't render tens of thousands of rows eagerly, collapsed branches are
 * not rendered but expanded ones all are; there is no virtualization.
 * Lynn-designed, not yet validated against product designs.
 */
export declare function Tree(props: TreeProps): import("react").JSX.Element;
