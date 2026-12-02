import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useId, useMemo, useRef } from 'react';
import { useControllable } from '../Calendar/useControllable.js';
import { DatePicker } from '../DatePicker/DatePicker.js';
import { ChevronDownIcon, FolderPlusIcon, PlusIcon, TrashIcon } from './icons.js';
const OPERATORS = {
    text: [
        { id: 'contains', label: 'contains', arity: 1 },
        { id: 'equals', label: 'is', arity: 1 },
        { id: 'not_equals', label: 'is not', arity: 1 },
        { id: 'starts_with', label: 'starts with', arity: 1 },
        { id: 'ends_with', label: 'ends with', arity: 1 },
        { id: 'empty', label: 'is empty', arity: 0 },
    ],
    number: [
        { id: 'eq', label: '=', arity: 1 },
        { id: 'neq', label: '≠', arity: 1 },
        { id: 'gt', label: '>', arity: 1 },
        { id: 'gte', label: '≥', arity: 1 },
        { id: 'lt', label: '<', arity: 1 },
        { id: 'lte', label: '≤', arity: 1 },
        { id: 'between', label: 'between', arity: 2 },
    ],
    date: [
        { id: 'on', label: 'is on', arity: 1 },
        { id: 'before', label: 'is before', arity: 1 },
        { id: 'after', label: 'is after', arity: 1 },
        { id: 'between', label: 'is between', arity: 2 },
    ],
    select: [
        { id: 'is', label: 'is', arity: 1 },
        { id: 'is_not', label: 'is not', arity: 1 },
        { id: 'in', label: 'is any of', arity: 'many' },
    ],
    boolean: [{ id: 'is', label: 'is', arity: 1 }],
};
let counter = 0;
const nextId = (p) => `${p}${++counter}`;
/** A fresh, empty top-level group. */
export function createQuery(combinator = 'and') {
    return { id: nextId('g'), combinator, rules: [] };
}
const isGroup = (n) => 'rules' in n;
function opsFor(field) {
    return field ? OPERATORS[field.type] : [];
}
function ruleComplete(rule, fields) {
    const field = fields.find((f) => f.id === rule.field);
    const op = opsFor(field).find((o) => o.id === rule.operator);
    if (!field || !op)
        return false;
    if (op.arity === 0)
        return true;
    const v = rule.value;
    if (op.arity === 2)
        return Array.isArray(v) && v.length === 2 && v[0] !== '' && v[1] !== '';
    if (op.arity === 'many')
        return Array.isArray(v) && v.length > 0;
    return typeof v === 'string' && v !== '';
}
/** True when every rule in the tree names a field and operator and has its value(s). */
export function isQueryValid(group, fields) {
    return group.rules.every((n) => (isGroup(n) ? isQueryValid(n, fields) : ruleComplete(n, fields)));
}
function describe(group, fields, root = true) {
    const parts = group.rules
        .map((n) => {
        if (isGroup(n))
            return describe(n, fields, false);
        const field = fields.find((f) => f.id === n.field);
        const op = opsFor(field).find((o) => o.id === n.operator);
        if (!field || !op)
            return '';
        const label = (raw) => field.options?.find((o) => o.value === raw)?.label ?? raw;
        const val = Array.isArray(n.value)
            ? op.arity === 2
                ? n.value.map(label).join(' and ')
                : n.value.map(label).join(', ')
            : label(n.value);
        return `${field.label} ${op.label}${op.arity === 0 ? '' : ` ${val || '…'}`}`;
    })
        .filter(Boolean);
    if (!parts.length)
        return '';
    const joined = parts.join(group.combinator === 'and' ? ' AND ' : ' OR ');
    return !root && parts.length > 1 ? `(${joined})` : joined;
}
function mapGroup(group, id, fn) {
    if (group.id === id)
        return fn(group);
    return {
        ...group,
        rules: group.rules.map((n) => (isGroup(n) ? mapGroup(n, id, fn) : n)),
    };
}
function mapRule(group, id, fn) {
    return {
        ...group,
        rules: group.rules.map((n) => (isGroup(n) ? mapRule(n, id, fn) : n.id === id ? fn(n) : n)),
    };
}
function removeNode(group, id) {
    return {
        ...group,
        rules: group.rules
            .filter((n) => n.id !== id)
            .map((n) => (isGroup(n) ? removeNode(n, id) : n)),
    };
}
function defaultValueFor(op) {
    if (!op)
        return '';
    return op.arity === 2 ? ['', ''] : op.arity === 'many' ? [] : '';
}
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
export function QueryBuilder(props) {
    const { fields, value, defaultValue, onChange, maxDepth = 3, showSummary = true, locale, disabled = false, className, style, } = props;
    const initial = useMemo(() => defaultValue ?? createQuery(), []); // eslint-disable-line react-hooks/exhaustive-deps
    const [query, setQuery] = useControllable(value, initial, (next) => onChange?.(next, { valid: isQueryValid(next, fields) }));
    const rootRef = useRef(null);
    const pending = useRef(null);
    useEffect(() => {
        if (!pending.current)
            return;
        const sel = pending.current;
        pending.current = null;
        rootRef.current?.querySelector(sel)?.focus();
    });
    const update = (next) => setQuery(next);
    const addRule = (groupId) => {
        const field = fields[0];
        if (!field)
            return;
        const op = opsFor(field)[0];
        const rule = {
            id: nextId('r'),
            field: field.id,
            operator: op?.id ?? '',
            value: defaultValueFor(op),
        };
        pending.current = `[data-qb-rule="${rule.id}"] select`;
        update(mapGroup(query, groupId, (g) => ({ ...g, rules: [...g.rules, rule] })));
    };
    const addGroup = (groupId) => {
        const group = createQuery('or');
        pending.current = `[data-qb-group="${group.id}"] [data-qb-add]`;
        update(mapGroup(query, groupId, (g) => ({ ...g, rules: [...g.rules, group] })));
    };
    const remove = (id, parentId) => {
        pending.current = `[data-qb-group="${parentId}"] > .lynn-qb-bar [data-qb-add]`;
        update(removeNode(query, id));
    };
    const setCombinator = (groupId, combinator) => update(mapGroup(query, groupId, (g) => ({ ...g, combinator })));
    const patchRule = (id, fn) => update(mapRule(query, id, fn));
    const summary = describe(query, fields);
    const renderGroup = (group, depth, parentId, label) => (_jsxs("div", { className: depth > 1 ? 'lynn-qb-group lynn-qb-group-nested' : 'lynn-qb-group', "data-qb-group": group.id, role: "group", "aria-label": label, children: [_jsxs("div", { className: "lynn-qb-bar", children: [_jsx(Combinator, { value: group.combinator, disabled: disabled, label: `${label} match`, onChange: (c) => setCombinator(group.id, c) }), _jsxs("button", { type: "button", className: "lynn-qb-btn", "data-qb-add": true, disabled: disabled || fields.length === 0, onClick: () => addRule(group.id), children: [_jsx(PlusIcon, { size: 14 }), "Add rule"] }), depth < maxDepth ? (_jsxs("button", { type: "button", className: "lynn-qb-btn", disabled: disabled || fields.length === 0, onClick: () => addGroup(group.id), children: [_jsx(FolderPlusIcon, { size: 14 }), "Add group"] })) : null, parentId ? (_jsxs("button", { type: "button", className: "lynn-qb-btn lynn-qb-btn-danger lynn-qb-bar-end", disabled: disabled, "aria-label": `Remove ${label.toLowerCase()}`, onClick: () => remove(group.id, parentId), children: [_jsx(TrashIcon, { size: 14 }), "Remove group"] })) : null] }), _jsxs("div", { className: "lynn-qb-rules", children: [group.rules.length === 0 ? _jsx("p", { className: "lynn-qb-empty", children: "No conditions yet. Add a rule to start." }) : null, group.rules.map((node, i) => isGroup(node) ? (renderGroup(node, depth + 1, group.id, `Group ${i + 1}`)) : (_jsx(RuleRow, { rule: node, fields: fields, label: `Condition ${i + 1}`, locale: locale, disabled: disabled, onPatch: (fn) => patchRule(node.id, fn), onRemove: () => remove(node.id, group.id) }, node.id)))] })] }, group.id));
    return (_jsxs("div", { ref: rootRef, className: ['lynn-qb', className].filter(Boolean).join(' '), style: style, role: "region", "aria-label": props['aria-label'] ?? 'Query builder', children: [renderGroup(query, 1, null, 'Conditions'), showSummary ? (_jsxs("p", { className: "lynn-qb-summary", "aria-live": "polite", children: [_jsx("span", { className: "lynn-qb-summary-label", children: "Reads as" }), summary || 'Everything (no conditions)'] })) : null] }));
}
function Combinator(props) {
    const { value, label, disabled, onChange } = props;
    return (_jsx("div", { className: "lynn-qb-seg", role: "radiogroup", "aria-label": label, children: ['and', 'or'].map((c) => (_jsx("button", { type: "button", role: "radio", "aria-checked": value === c, tabIndex: value === c ? 0 : -1, disabled: disabled, className: value === c ? 'lynn-qb-seg-btn lynn-qb-seg-btn-on' : 'lynn-qb-seg-btn', onClick: () => onChange(c), onKeyDown: (event) => {
                if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    event.preventDefault();
                    const other = c === 'and' ? 'or' : 'and';
                    onChange(other);
                    event.currentTarget.parentElement?.querySelector(`[aria-checked]:not([aria-checked="true"])`)?.focus();
                }
            }, children: c.toUpperCase() }, c))) }));
}
function Select(props) {
    return (_jsxs("span", { className: ['lynn-qb-select', props.className].filter(Boolean).join(' '), children: [_jsx("select", { className: "lynn-qb-control", "aria-label": props.label, "aria-invalid": props.invalid || undefined, value: props.value, disabled: props.disabled, onChange: (event) => props.onChange(event.target.value), children: props.children }), _jsx(ChevronDownIcon, { size: 14, className: "lynn-qb-select-icon" })] }));
}
function RuleRow(props) {
    const { rule, fields, label, locale, disabled, onPatch, onRemove } = props;
    const uid = useId();
    const field = fields.find((f) => f.id === rule.field);
    const ops = opsFor(field);
    const op = ops.find((o) => o.id === rule.operator);
    const complete = ruleComplete(rule, fields);
    const setField = (id) => {
        const nextField = fields.find((f) => f.id === id);
        const nextOp = opsFor(nextField)[0];
        onPatch((r) => ({ ...r, field: id, operator: nextOp?.id ?? '', value: defaultValueFor(nextOp) }));
    };
    const setOperator = (id) => {
        const nextOp = ops.find((o) => o.id === id);
        onPatch((r) => {
            // Keep the value when the editor shape is unchanged, else reset it.
            const same = op && nextOp && op.arity === nextOp.arity;
            return { ...r, operator: id, value: same ? r.value : defaultValueFor(nextOp) };
        });
    };
    const setValue = (v) => onPatch((r) => ({ ...r, value: v }));
    const single = typeof rule.value === 'string' ? rule.value : '';
    const list = Array.isArray(rule.value) ? rule.value : [];
    const textInput = (v, on, name, invalid) => (_jsx("input", { className: "lynn-qb-control lynn-qb-input", type: field?.type === 'number' ? 'number' : 'text', "aria-label": name, "aria-invalid": invalid || undefined, placeholder: name === 'Value' ? 'Enter a value' : name, value: v, disabled: disabled, onChange: (event) => on(event.target.value) }));
    let editor = null;
    if (field && op && op.arity !== 0) {
        if (field.type === 'select' || field.type === 'boolean') {
            const options = field.type === 'boolean'
                ? [
                    { value: 'true', label: 'Yes' },
                    { value: 'false', label: 'No' },
                ]
                : (field.options ?? []);
            if (op.arity === 'many') {
                editor = (_jsx("div", { className: "lynn-qb-chips", role: "group", "aria-label": "Values", children: options.map((o) => {
                        const on = list.includes(o.value);
                        return (_jsx("button", { type: "button", "aria-pressed": on, disabled: disabled, className: on ? 'lynn-qb-chip lynn-qb-chip-on' : 'lynn-qb-chip', onClick: () => setValue(on ? list.filter((x) => x !== o.value) : [...list, o.value]), children: o.label }, o.value));
                    }) }));
            }
            else {
                editor = (_jsxs(Select, { label: "Value", value: single, disabled: disabled, invalid: !complete && single === '', onChange: setValue, children: [_jsx("option", { value: "", disabled: true, children: "Choose" }), options.map((o) => (_jsx("option", { value: o.value, children: o.label }, o.value)))] }));
            }
        }
        else if (field.type === 'date') {
            const dateBox = (v, on, name) => (_jsx(DatePicker, { label: name, className: "lynn-qb-date", value: v || null, locale: locale, disabled: disabled, onChange: (next) => on(next ?? '') }));
            editor =
                op.arity === 2 ? (_jsxs(_Fragment, { children: [dateBox(list[0] ?? '', (v) => setValue([v, list[1] ?? '']), 'From'), _jsx("span", { className: "lynn-qb-and", "aria-hidden": "true", children: "and" }), dateBox(list[1] ?? '', (v) => setValue([list[0] ?? '', v]), 'To')] })) : (dateBox(single, setValue, 'Value'));
        }
        else if (op.arity === 2) {
            editor = (_jsxs(_Fragment, { children: [textInput(list[0] ?? '', (v) => setValue([v, list[1] ?? '']), 'From', !complete && !list[0]), _jsx("span", { className: "lynn-qb-and", "aria-hidden": "true", children: "and" }), textInput(list[1] ?? '', (v) => setValue([list[0] ?? '', v]), 'To', !complete && !list[1])] }));
        }
        else {
            editor = textInput(single, setValue, 'Value', !complete && single === '');
        }
    }
    return (_jsxs("div", { className: "lynn-qb-rule", "data-qb-rule": rule.id, role: "group", "aria-label": label, "aria-describedby": complete ? undefined : `${uid}-hint`, children: [_jsx(Select, { label: "Field", value: rule.field, disabled: disabled, onChange: setField, children: fields.map((f) => (_jsx("option", { value: f.id, children: f.label }, f.id))) }), _jsx(Select, { label: "Operator", value: rule.operator, disabled: disabled, onChange: setOperator, children: ops.map((o) => (_jsx("option", { value: o.id, children: o.label }, o.id))) }), _jsx("div", { className: "lynn-qb-value", children: editor }), !complete ? (_jsx("span", { className: "lynn-visually-hidden", id: `${uid}-hint`, children: "This condition needs a value." })) : null, _jsx("button", { type: "button", className: "lynn-qb-icon-btn", "aria-label": `Remove ${label.toLowerCase()}`, disabled: disabled, onClick: onRemove, children: _jsx(TrashIcon, { size: 16 }) })] }));
}
