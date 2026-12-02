# Agentic gaps

What Agentic does **not** have yet. A gap is named here and left undrawn: do not build a look-alike and call it an Agentic component. Source: AGENTIC-SPEC.md ("Known gaps to design, not yet seen in the demo") and AGENTIC-DISCOVERY.md.

## Interaction states with no design yet

None of these appear in the demo, so the library does not invent them. Until a designer provides one, a prototype that needs it labels the element `data-nds-source="hand-built"` and lists it in its own `GAPS.md`.

| Gap | What is missing | Nearest real piece (do not stretch it) |
|---|---|---|
| Approval gate | A human confirms an agent action before it runs | `RecommendedActionCard` only reports `onAction`; it is not a gate |
| Tool-call trace | Which tool the agent called, with inputs and result | `Timeline` shows plain-language steps, not calls |
| Agent plan with progress | A plan the agent follows and its progress | `Timeline` / `Stepper` show ordered steps only |
| Human and agent handoff | Passing a conversation between a person and an agent | none |
| Agent status and presence | Whether an agent is available, busy or offline | `PulseDot` is a live indicator, not a presence model |
| Undo | Reverting something an agent did | `FeedbackBar` has no undo |
| Confidence indicator | How sure the AI is | `GaugeRing` is a bounded score, not confidence |
| Error and "agent could not" states | A failure or refusal in the AI surfaces | `EmptyState` is for empty data, not failure |

## Foundations questions

- **13px text.** The demo uses 13px in places. It is an off-scale outlier and is deliberately not a token or a component size.
- **Purple label value.** The demo's AI label color is `#6149c1` (`--lyra-accent-purple-strong`). The Lyra base ramp in this repo has purple-500 `#6E56CC`. `tokens.css` references the demo's variable and falls back to `#6149c1`.
- **Brand ramp naming.** The spec calls the primary `primary-600` (`#166CCA`); Lyra's base ramp here calls the same value `brand-500`. Tokens reference Lyra by role (`--lyra-color-bg-primary`), so the naming difference does not matter.
- **Derived dark values.** The demo's `.dark` rule is 45 variables; only background, card, foreground, border and primary were provided to this build. Secondary text, status, AI-surface and shell values in `.dark` are derived and marked `/* derived */` in `tokens.css`. Replace them with the demo's values when the full map is exported.
- **Fonts.** The playground inlines Inter 400/500/600 from the Lyra kit. The package itself does not ship `@font-face`; load Inter (the Lyra kit already does) or the stack falls back to system fonts.

## Components not in release 1

- `Stepper` is `Timeline` in horizontal orientation, not a separate designed component.
- Charts: the chart ramps are tokens only (`--agentic-chart-1..5`). There is no chart component. Use the host's chart library with these tokens.
- Sidebar has no collapsed (icon-only) rail yet, and TopNav has no menus: its buttons report clicks, the caller owns the popovers.
- No modal, tooltip, toast or form controls beyond `AskBar`. Use the real Lyra components for those (they share the Lyra tokens), and label them as such.

## Not verified

- Not audited with `run_full_audit(system: "agentic")`: the Agentic audit target belongs to the audit session and does not exist yet.
- Contrast was checked by eye in the playground in light and dark, not measured. Derived dark values in particular need a measured pass.
- Keyboard behavior was exercised for the streaming flow only. Arrow-key movement in the tab and segmented components is implemented but untested in a screen reader.
