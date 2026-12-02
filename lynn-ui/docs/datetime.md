# Datetime group: library table lines

| Component | For | Covers |
|---|---|---|
| Calendar | Month grid for one day or a range, one or two months, WAI-ARIA date-grid keyboard model, `YYYY-MM-DD` values. | Lyra Calendar |
| DatePicker | Date field: typed (locale order) or picked from a calendar popover; min, max, blocked days, inline errors. | Lyra Date Picker |
| DateRangePicker | Two linked date fields and a range calendar with hover preview and optional preset ranges. | Lyra Date Range Picker |
| TimePicker | Time combobox with a step list, forgiving typing, min and max, 12 or 24 hour display, `HH:mm` value. | Lyra Time Picker |
| DateTimePicker | A date and a time picked together; zone-less wall clock plus optional `timeZone` label. Lynn-designed. | none (Lyra has no date-time picker) |
| QueryBuilder | Filter conditions as field, operator, value rows joined by AND or OR, with nestable groups and a plain-language summary. | Lyra Query Builder and Query Builder Filter Types |
| TransferList | Dual list with checkboxes, move buttons, filters and a live status. | Lyra transfer pattern (no named component) |
| Tree | Expandable, selectable tree with WAI-ARIA tree keyboard model and type-ahead. | Lyra tree patterns |

Helpers exported alongside: `DateUtils` (namespace of the date math), `zonedToInstant(value, timeZone)`, `createQuery()`, `isQueryValid(query, fields)`.

Not in Lynn yet: month/year dropdown headers in Calendar, drag-to-reorder in TransferList, async (lazy) children in Tree, a Query Builder "mandatory/default filters" mode.
