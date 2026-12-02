import type { CSSProperties } from 'react';
export type QueryFieldType = 'text' | 'number' | 'date' | 'select' | 'boolean';
export interface QueryField {
    /** Stable key stored in each rule. */
    id: string;
    label: string;
    type: QueryFieldType;
    /** Choices, required for `select`. */
    options?: Array<{
        value: string;
        label: string;
    }>;
}
export interface QueryRule {
    id: string;
    field: string;
    operator: string;
    /** One value, a list (`in`), or `[from, to]` (`between`). Always strings; numbers and dates are not coerced. */
    value: string | string[];
}
export interface QueryGroup {
    id: string;
    combinator: 'and' | 'or';
    rules: Array<QueryRule | QueryGroup>;
}
export interface QueryBuilderProps {
    /** The fields a rule can test. */
    fields: QueryField[];
    /** The query tree. Controlled when provided. */
    value?: QueryGroup;
    defaultValue?: QueryGroup;
    /** Called on every edit with the new tree and whether every rule is complete. */
    onChange?: (query: QueryGroup, meta: {
        valid: boolean;
    }) => void;
    /** Deepest group nesting allowed; 1 means a flat list with no sub-groups. */
    maxDepth?: number;
    /** Show the plain-language sentence under the builder. */
    showSummary?: boolean;
    /** BCP 47 tag for date fields. */
    locale?: string;
    disabled?: boolean;
    /** Accessible name of the builder. */
    'aria-label'?: string;
    className?: string;
    style?: CSSProperties;
}
/** A fresh, empty top-level group. */
export declare function createQuery(combinator?: 'and' | 'or'): QueryGroup;
/** True when every rule in the tree names a field and operator and has its value(s). */
export declare function isQueryValid(group: QueryGroup, fields: QueryField[]): boolean;
/**
 * A builder for filter conditions: rows of field, operator and value, joined
 * by AND or OR, with nestable groups.
 *
 * Each rule is a labelled group of native controls, so it works with a
 * keyboard and screen reader out of the box. The operator list follows the
 * field's type (text, number, date, select, boolean) and the value editor
 * follows the operator (`between` shows two inputs, `is any of` shows
 * toggleable options, `is empty` shows none). Adding a rule moves focus to
 * its field; removing one returns focus to the group's "Add rule" button.
 * A plain-language summary underneath mirrors the tree.
 *
 * Usage: pass `fields`, then either control it with `value` and `onChange`
 * or give `defaultValue`. Start from `createQuery()`. `onChange` gives you the
 * tree and `{ valid }`; gate your Apply button on `valid`, or call
 * `isQueryValid`. Values are strings, convert them in your own query layer.
 * `maxDepth={1}` disables sub-groups.
 *
 * Don't: don't change a rule's `field` in your own state without resetting
 * its `operator` and `value`, the operator may not exist for the new type.
 * Don't use it for a one-off search box, use `SearchInput`. Lynn-designed, with explicit rows
 * and groups rather than filter chips; not yet validated against product designs.
 */
export declare function QueryBuilder(props: QueryBuilderProps): import("react").JSX.Element;
