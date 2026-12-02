# Inputs group (S1): Lyra forms

One line per component, for the integrator to merge into the library tables. All built on Lynn tokens; behavior ported from Lyra, no Lyra styling.

| Component | What it is for | Covers |
|---|---|---|
| Label | Text label for a control, with required asterisk (plus hidden "required") and optional suffix. | Lyra Label |
| FormField | Label, control, help, error as one wired unit (ids, `aria-describedby`, `aria-invalid`, live error). Every input here reads its context. `group` mode for sets. | Lyra Label, Error Message, Forms pattern |
| Checkbox | Native checkbox, restyled; mixed state; works inside CheckboxGroup. | Lyra Checkbox |
| CheckboxGroup | Several Checkboxes sharing one array value, `role="group"`. | Lyra Checkbox Group |
| Radio | Native radio, restyled. | Lyra Radio Button |
| RadioGroup | One-of-many, `role="radiogroup"`, native arrow-key roving. | Lyra Radio Button Group |
| Select | Single or multiple choice listbox, optional search, typeahead, flips up near the bottom edge. | Lyra Select, Dropdown |
| Autocomplete | Text input with suggestions (ARIA 1.2 combobox), async via `filter={false}` and `loading`. | Lyra Autocomplete |
| Textarea | Multi-line field with counter and autosize. | Lyra Textarea, Text Counter |
| NumberField | Number input with steppers, min/max/step clamp, `role="spinbutton"`. | Lyra Numeric Selector |
| Slider | Single-value slider on native range input. | Lyra Range Slider (single) |
| RangeSlider | Two-thumb range slider, two native range inputs. | Lyra Range Slider |
| FileUpload | Drag and drop target, validated list with progress, errors, retry, remove. | Lyra File Upload |
| ToggleGroup | Segmented control (single) or toggle row (multiple); icon-only supported. | Lyra Toggle Group, Agentic SegmentedToggle |
| Chip | Static, selectable, removable or both token. | Lyra Chip |
| ChipGroup | Wrapping set of chips with selection, removal, overflow and focus hand-off. | Lyra Chip Group |
