import { useEffect, useId, useMemo, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useControllable } from '../Calendar/useControllable.js';
import { DatePicker } from '../DatePicker/DatePicker.js';
import { ChevronDownIcon, FolderPlusIcon, PlusIcon, TrashIcon } from './icons.js';

export type QueryFieldType = 'text' | 'number' | 'date' | 'select' | 'boolean';

export interface QueryField {
  /** Stable key stored in each rule. */
  id: string;
  label: string;
  type: QueryFieldType;
  /** Choices, required for `select`. */
  options?: Array<{ value: string; label: string }>;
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
  onChange?: (query: QueryGroup, meta: { valid: boolean }) => void;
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

interface Operator {
  id: string;
  label: string;
  /** How many values it takes: 0, 1, 2 (`between`) or `many` (a list). */
  arity: 0 | 1 | 2 | 'many';
}

const OPERATORS: Record<QueryFieldType, Operator[]> = {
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
const nextId = (p: string) => `${p}${++counter}`;

/** A fresh, empty top-level group. */
export function createQuery(combinator: 'and' | 'or' = 'and'): QueryGroup {
  return { id: nextId('g'), combinator, rules: [] };
}

const isGroup = (n: QueryRule | QueryGroup): n is QueryGroup => 'rules' in n;

function opsFor(field: QueryField | undefined): Operator[] {
  return field ? OPERATORS[field.type] : [];
}

function ruleComplete(rule: QueryRule, fields: QueryField[]): boolean {
  const field = fields.find((f) => f.id === rule.field);
  const op = opsFor(field).find((o) => o.id === rule.operator);
  if (!field || !op) return false;
  if (op.arity === 0) return true;
  const v = rule.value;
  if (op.arity === 2) return Array.isArray(v) && v.length === 2 && v[0] !== '' && v[1] !== '';
  if (op.arity === 'many') return Array.isArray(v) && v.length > 0;
  return typeof v === 'string' && v !== '';
}

/** True when every rule in the tree names a field and operator and has its value(s). */
export function isQueryValid(group: QueryGroup, fields: QueryField[]): boolean {
  return group.rules.every((n) => (isGroup(n) ? isQueryValid(n, fields) : ruleComplete(n, fields)));
}

function describe(group: QueryGroup, fields: QueryField[], root = true): string {
  const parts = group.rules
    .map((n) => {
      if (isGroup(n)) return describe(n, fields, false);
      const field = fields.find((f) => f.id === n.field);
      const op = opsFor(field).find((o) => o.id === n.operator);
      if (!field || !op) return '';
      const label = (raw: string) => field.options?.find((o) => o.value === raw)?.label ?? raw;
      const val = Array.isArray(n.value)
        ? op.arity === 2
          ? n.value.map(label).join(' and ')
          : n.value.map(label).join(', ')
        : label(n.value);
      return `${field.label} ${op.label}${op.arity === 0 ? '' : ` ${val || '…'}`}`;
    })
    .filter(Boolean);
  if (!parts.length) return '';
  const joined = parts.join(group.combinator === 'and' ? ' AND ' : ' OR ');
  return !root && parts.length > 1 ? `(${joined})` : joined;
}

function mapGroup(group: QueryGroup, id: string, fn: (g: QueryGroup) => QueryGroup): QueryGroup {
  if (group.id === id) return fn(group);
  return {
    ...group,
    rules: group.rules.map((n) => (isGroup(n) ? mapGroup(n, id, fn) : n)),
  };
}

function mapRule(group: QueryGroup, id: string, fn: (r: QueryRule) => QueryRule): QueryGroup {
  return {
    ...group,
    rules: group.rules.map((n) => (isGroup(n) ? mapRule(n, id, fn) : n.id === id ? fn(n) : n)),
  };
}

function removeNode(group: QueryGroup, id: string): QueryGroup {
  return {
    ...group,
    rules: group.rules
      .filter((n) => n.id !== id)
      .map((n) => (isGroup(n) ? removeNode(n, id) : n)),
  };
}

function defaultValueFor(op: Operator | undefined): string | string[] {
  if (!op) return '';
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
export function QueryBuilder(props: QueryBuilderProps) {
  const {
    fields,
    value,
    defaultValue,
    onChange,
    maxDepth = 3,
    showSummary = true,
    locale,
    disabled = false,
    className,
    style,
  } = props;

  const initial = useMemo(() => defaultValue ?? createQuery(), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [query, setQuery] = useControllable<QueryGroup>(value, initial, (next) =>
    onChange?.(next, { valid: isQueryValid(next, fields) }),
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);
  useEffect(() => {
    if (!pending.current) return;
    const sel = pending.current;
    pending.current = null;
    rootRef.current?.querySelector<HTMLElement>(sel)?.focus();
  });

  const update = (next: QueryGroup) => setQuery(next);

  const addRule = (groupId: string) => {
    const field = fields[0];
    if (!field) return;
    const op = opsFor(field)[0];
    const rule: QueryRule = {
      id: nextId('r'),
      field: field.id,
      operator: op?.id ?? '',
      value: defaultValueFor(op),
    };
    pending.current = `[data-qb-rule="${rule.id}"] select`;
    update(mapGroup(query, groupId, (g) => ({ ...g, rules: [...g.rules, rule] })));
  };

  const addGroup = (groupId: string) => {
    const group = createQuery('or');
    pending.current = `[data-qb-group="${group.id}"] [data-qb-add]`;
    update(mapGroup(query, groupId, (g) => ({ ...g, rules: [...g.rules, group] })));
  };

  const remove = (id: string, parentId: string) => {
    pending.current = `[data-qb-group="${parentId}"] > .lynn-qb-bar [data-qb-add]`;
    update(removeNode(query, id));
  };

  const setCombinator = (groupId: string, combinator: 'and' | 'or') =>
    update(mapGroup(query, groupId, (g) => ({ ...g, combinator })));

  const patchRule = (id: string, fn: (r: QueryRule) => QueryRule) => update(mapRule(query, id, fn));

  const summary = describe(query, fields);

  const renderGroup = (group: QueryGroup, depth: number, parentId: string | null, label: string): ReactNode => (
    <div
      className={depth > 1 ? 'lynn-qb-group lynn-qb-group-nested' : 'lynn-qb-group'}
      data-qb-group={group.id}
      role="group"
      aria-label={label}
      key={group.id}
    >
      <div className="lynn-qb-bar">
        <Combinator
          value={group.combinator}
          disabled={disabled}
          label={`${label} match`}
          onChange={(c) => setCombinator(group.id, c)}
        />
        <button
          type="button"
          className="lynn-qb-btn"
          data-qb-add
          disabled={disabled || fields.length === 0}
          onClick={() => addRule(group.id)}
        >
          <PlusIcon size={14} />
          Add rule
        </button>
        {depth < maxDepth ? (
          <button
            type="button"
            className="lynn-qb-btn"
            disabled={disabled || fields.length === 0}
            onClick={() => addGroup(group.id)}
          >
            <FolderPlusIcon size={14} />
            Add group
          </button>
        ) : null}
        {parentId ? (
          <button
            type="button"
            className="lynn-qb-btn lynn-qb-btn-danger lynn-qb-bar-end"
            disabled={disabled}
            aria-label={`Remove ${label.toLowerCase()}`}
            onClick={() => remove(group.id, parentId)}
          >
            <TrashIcon size={14} />
            Remove group
          </button>
        ) : null}
      </div>
      <div className="lynn-qb-rules">
        {group.rules.length === 0 ? <p className="lynn-qb-empty">No conditions yet. Add a rule to start.</p> : null}
        {group.rules.map((node, i) =>
          isGroup(node) ? (
            renderGroup(node, depth + 1, group.id, `Group ${i + 1}`)
          ) : (
            <RuleRow
              key={node.id}
              rule={node}
              fields={fields}
              label={`Condition ${i + 1}`}
              locale={locale}
              disabled={disabled}
              onPatch={(fn) => patchRule(node.id, fn)}
              onRemove={() => remove(node.id, group.id)}
            />
          ),
        )}
      </div>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={['lynn-qb', className].filter(Boolean).join(' ')}
      style={style}
      role="region"
      aria-label={props['aria-label'] ?? 'Query builder'}
    >
      {renderGroup(query, 1, null, 'Conditions')}
      {showSummary ? (
        <p className="lynn-qb-summary" aria-live="polite">
          <span className="lynn-qb-summary-label">Reads as</span>
          {summary || 'Everything (no conditions)'}
        </p>
      ) : null}
    </div>
  );
}

function Combinator(props: {
  value: 'and' | 'or';
  label: string;
  disabled: boolean;
  onChange: (v: 'and' | 'or') => void;
}) {
  const { value, label, disabled, onChange } = props;
  return (
    <div className="lynn-qb-seg" role="radiogroup" aria-label={label}>
      {(['and', 'or'] as const).map((c) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={value === c}
          tabIndex={value === c ? 0 : -1}
          disabled={disabled}
          className={value === c ? 'lynn-qb-seg-btn lynn-qb-seg-btn-on' : 'lynn-qb-seg-btn'}
          onClick={() => onChange(c)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              const other = c === 'and' ? 'or' : 'and';
              onChange(other);
              (event.currentTarget.parentElement?.querySelector(`[aria-checked]:not([aria-checked="true"])`) as HTMLElement | null)?.focus();
            }
          }}
        >
          {c.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Select(props: {
  label: string;
  value: string;
  disabled: boolean;
  invalid?: boolean;
  onChange: (v: string) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={['lynn-qb-select', props.className].filter(Boolean).join(' ')}>
      <select
        className="lynn-qb-control"
        aria-label={props.label}
        aria-invalid={props.invalid || undefined}
        value={props.value}
        disabled={props.disabled}
        onChange={(event) => props.onChange(event.target.value)}
      >
        {props.children}
      </select>
      <ChevronDownIcon size={14} className="lynn-qb-select-icon" />
    </span>
  );
}

function RuleRow(props: {
  rule: QueryRule;
  fields: QueryField[];
  label: string;
  locale?: string;
  disabled: boolean;
  onPatch: (fn: (r: QueryRule) => QueryRule) => void;
  onRemove: () => void;
}) {
  const { rule, fields, label, locale, disabled, onPatch, onRemove } = props;
  const uid = useId();
  const field = fields.find((f) => f.id === rule.field);
  const ops = opsFor(field);
  const op = ops.find((o) => o.id === rule.operator);
  const complete = ruleComplete(rule, fields);

  const setField = (id: string) => {
    const nextField = fields.find((f) => f.id === id)!;
    const nextOp = opsFor(nextField)[0];
    onPatch((r) => ({ ...r, field: id, operator: nextOp?.id ?? '', value: defaultValueFor(nextOp) }));
  };

  const setOperator = (id: string) => {
    const nextOp = ops.find((o) => o.id === id);
    onPatch((r) => {
      // Keep the value when the editor shape is unchanged, else reset it.
      const same = op && nextOp && op.arity === nextOp.arity;
      return { ...r, operator: id, value: same ? r.value : defaultValueFor(nextOp) };
    });
  };

  const setValue = (v: string | string[]) => onPatch((r) => ({ ...r, value: v }));

  const single = typeof rule.value === 'string' ? rule.value : '';
  const list = Array.isArray(rule.value) ? rule.value : [];

  const textInput = (v: string, on: (v: string) => void, name: string, invalid: boolean) => (
    <input
      className="lynn-qb-control lynn-qb-input"
      type={field?.type === 'number' ? 'number' : 'text'}
      aria-label={name}
      aria-invalid={invalid || undefined}
      placeholder={name === 'Value' ? 'Enter a value' : name}
      value={v}
      disabled={disabled}
      onChange={(event) => on(event.target.value)}
    />
  );

  let editor: ReactNode = null;
  if (field && op && op.arity !== 0) {
    if (field.type === 'select' || field.type === 'boolean') {
      const options =
        field.type === 'boolean'
          ? [
              { value: 'true', label: 'Yes' },
              { value: 'false', label: 'No' },
            ]
          : (field.options ?? []);
      if (op.arity === 'many') {
        editor = (
          <div className="lynn-qb-chips" role="group" aria-label="Values">
            {options.map((o) => {
              const on = list.includes(o.value);
              return (
                <button
                  key={o.value}
                  type="button"
                  aria-pressed={on}
                  disabled={disabled}
                  className={on ? 'lynn-qb-chip lynn-qb-chip-on' : 'lynn-qb-chip'}
                  onClick={() => setValue(on ? list.filter((x) => x !== o.value) : [...list, o.value])}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
        );
      } else {
        editor = (
          <Select label="Value" value={single} disabled={disabled} invalid={!complete && single === ''} onChange={setValue}>
            <option value="" disabled>
              Choose
            </option>
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        );
      }
    } else if (field.type === 'date') {
      const dateBox = (v: string, on: (v: string) => void, name: string) => (
        <DatePicker
          label={name}
          className="lynn-qb-date"
          value={v || null}
          locale={locale}
          disabled={disabled}
          onChange={(next) => on(next ?? '')}
        />
      );
      editor =
        op.arity === 2 ? (
          <>
            {dateBox(list[0] ?? '', (v) => setValue([v, list[1] ?? '']), 'From')}
            <span className="lynn-qb-and" aria-hidden="true">
              and
            </span>
            {dateBox(list[1] ?? '', (v) => setValue([list[0] ?? '', v]), 'To')}
          </>
        ) : (
          dateBox(single, setValue, 'Value')
        );
    } else if (op.arity === 2) {
      editor = (
        <>
          {textInput(list[0] ?? '', (v) => setValue([v, list[1] ?? '']), 'From', !complete && !list[0])}
          <span className="lynn-qb-and" aria-hidden="true">
            and
          </span>
          {textInput(list[1] ?? '', (v) => setValue([list[0] ?? '', v]), 'To', !complete && !list[1])}
        </>
      );
    } else {
      editor = textInput(single, setValue, 'Value', !complete && single === '');
    }
  }

  return (
    <div className="lynn-qb-rule" data-qb-rule={rule.id} role="group" aria-label={label} aria-describedby={complete ? undefined : `${uid}-hint`}>
      <Select label="Field" value={rule.field} disabled={disabled} onChange={setField}>
        {fields.map((f) => (
          <option key={f.id} value={f.id}>
            {f.label}
          </option>
        ))}
      </Select>
      <Select label="Operator" value={rule.operator} disabled={disabled} onChange={setOperator}>
        {ops.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </Select>
      <div className="lynn-qb-value">{editor}</div>
      {!complete ? (
        <span className="lynn-visually-hidden" id={`${uid}-hint`}>
          This condition needs a value.
        </span>
      ) : null}
      <button
        type="button"
        className="lynn-qb-icon-btn"
        aria-label={`Remove ${label.toLowerCase()}`}
        disabled={disabled}
        onClick={onRemove}
      >
        <TrashIcon size={16} />
      </button>
    </div>
  );
}
