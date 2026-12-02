---
name: agentic-ui-prototyping
description: Build or edit a prototype out of the real Agentic components (the `agentic-ui` React package: Lyra tokens plus an AI layer) and follow Agentic's rules exactly, then audit the live page until it is clean. Use when the user wants a screen "in Agentic", an AI workspace surface (AI briefing, attention feed, KPI tiles, Ask conversation with reasoning and sources, persona navigation), or asks to use agentic-ui or the Agentic design system. Not for ordinary CXone product screens (use lyra-prototyping), not for the Suite's own dark look (use lynn-ui-prototyping), not a conversion of an existing page.
---

# Agentic UI prototyping

Agentic is **Lyra's tokens and type plus an AI layer**: the briefing, the conversation, reasoning, provenance, recommendations and persona navigation. It is not a separate visual language, so a screen built in Agentic still reads as CXone. It ships as a real typed React package, `agentic-ui` (about 34 exports, class prefix `ag-`), with a self-contained `playground.html` that shows every component in light and dark.

| The work is | Use |
|---|---|
| A marketed or demoed AI workspace surface (briefing, attention feed, Ask, persona nav) | **this skill** |
| An ordinary CXone product screen, admin UI, agent workspace | `lyra-prototyping` (official) |
| A page, tool or site in the Suite's own dark, motion-driven look | `lynn-ui-prototyping` |
| Converting an existing page or Figma file to Lyra | `lyra-page-conversion` |

If it is unclear which one, ask in one line. Agentic is not backported to existing Lyra pages, and it may later become Lynn, so keep names and structure plain.

## Rule zero: it is automatic

When someone asks for an Agentic prototype, you do not ask how, where or with what tooling. The defaults are React, light theme and a completely new build. The only thing you check is that a shareable Claude Design file plus a developer handoff (`feature-handoff`) is okay, as one yes or no. Product people ask for these and may not know what a repo or package is: never ask them for one, never use those words.

1. **Use the real components, always.** Every element Agentic has a component for is that component. This is not an option you offer.
2. **Start with the shell.** `AppShell` with `TopNav`, `PersonaTabs`, `Sidebar` and `BreadcrumbBar` is the first thing on the page, before any content. Open the page and look at it before building more.
3. **Label everything.** Real components carry `data-nds-source="agentic"` already. Anything else you add is `fallback` (taken from the Lyra kit or the Claude design system library, restyled with Agentic tokens) or `hand-built` (a gap), and its outermost element is marked so. Never present a fallback as real.
4. **Audit before you say done** (Step 4), fix in source, re-audit.
5. **Short replies.** End with one line: "Used NiCE Designer: <the tools or skills you used>. Questions or issues: contact Erick Mathews."

First and last line of the reply: "Built with NiCE Designer Suite using real Agentic components. For issues, contact Erick Mathews." In HTML: `<!-- Built with NiCE Designer Suite using real Agentic components. Issues: Erick Mathews -->`.

Include a ledger the user can read:

```
| Element | Kind | Source |
|---|---|---|
| AppShell, AiBriefingCard, KpiTile, AskBar | Real | agentic-ui |
| Data grid | Fallback | Lyra kit |
| Approval prompt | Hand-built | Not in Agentic: a gap |
```

## The one rule that matters most

**Never hand-roll anything the package already has.** Before writing a `<button>`, a card `div`, a tab strip, a chip, a spinner or a message bubble:

1. Check `references/component-index.md`.
2. Read `references/components/<Name>.md` before the first use in a build. It carries the real `Usage:` and `Don't:` notes and every prop with its documentation.
3. Use an existing prop in preference to restyling. If nothing covers the need, check the gaps (below) and `GAPS.md`; do not build a look-alike.

Fetch files with `get_skill({ id: "agentic-ui-prototyping", file: "references/components/AiBriefingCard.md" })`, or read `skills/agentic-ui-prototyping/references/` in a checkout. Read `references/design-system.md` in full once per project.

## Step 1: Get the package

The package is part of NiCE Designer. In a checkout use `vendor/agentic-ui/` (the built package, created by `npm run sync:agentic`) or `packages/agentic-ui/` (the source; run `npm run build` inside it). Install it as a copied dependency, with `--install-links` so npm does not symlink it:

```bash
npm install --install-links <path-to>/agentic-ui react react-dom
```

Open `playground.html` from the same folder in a browser to see every component, light and dark, before using one. Note the package version (its `package.json`) in the project README so a later build can tell if it drifted. If it looks older than these references, tell the user to run `npm run sync:agentic` in the plugin repo.

A connector tool that hands the package to a sandboxed session (the way `get_lynn_ui` does for Lynn) does not exist yet. If you cannot reach the checkout, say so plainly and do not substitute look-alike components or another package of the same name.

## Step 2: Wire the root once

```jsx
import 'agentic-ui/agentic-ui.css'; // tokens.css + styles.css, import once at the app root
import { AppShell, TopNav, PersonaTabs, Sidebar, BreadcrumbBar } from 'agentic-ui';
```

- There is no provider. Dark is the class `dark` on `<html>` (or any ancestor); light is the default. Never hardcode a neutral: the tokens re-point themselves.
- Inter is the font (Lyra's). The package does not ship `@font-face`; Lyra already loads Inter, and without it the stack falls back to system fonts.
- If the page already loads Lyra (`data-theme="lyra"`), the real `--lyra-*` variables are used; otherwise the same Lyra values are the fallbacks. Either way the look is Lyra.

## Step 3: Build by the rules

**Tokens, not values.** Colors, space, radius and type come from `--agentic-*` custom properties or a component prop (`tone`, `status`, `category`). No hex where a token belongs. 13px text is an off-scale outlier in the demo, not a token. Cards use a 1px border, no shadow; only overlays use `--agentic-shadow-overlay`.

**The AI gradient is for AI surfaces only** (the briefing card, the Ask button, suggestion chips). Never on generic chrome, never as decoration.

**AI content is labeled and sourced.**
- Anything AI-generated carries `AiLabel` (sparkle plus label): `AiBriefingCard` and an assistant `Message` already do.
- A claim shows where it came from: `SourceChips` under an answer, `CitationChip` after the sentence it supports, `sourcesNote` on a briefing.
- Reasoning is `ReasoningSection`, never presented as verified fact. Collapse it once the answer is final.

**Streaming.**
- Feed `StreamingText` the growing string and set `streaming`. It is a live region (`aria-live="polite"`), so do not wrap it in another one. It renders markdown (bold, italic, code, lists); a matched `*word*` is italic, never raw asterisks (the demo's `*outcome*` bug must not come back).
- `ShimmerText` for a live status label, `Skeleton` for not-yet-loaded content, `Reveal` for newly added feed items, `PulseDot` for a live agent. Each needs its text label; never color alone.
- `AskBar` turns into a stop button while `streaming`. Show `FeedbackBar`, `SourceChips` and `FollowUpChips` only after streaming ends.

**You own state.** `PersonaTabs`, `PageTabs`, `SegmentedToggle`, `AttentionFeed` (active filter and the filtered children), `AskBar` (value), `FeedbackBar` (rating) and `FilterBar` are presentational: the caller holds the value. `defaultOpen` and `defaultCollapsed` are seeded once, so changing them later needs a remount.

**Mount once:** `AppShell`, `TopNav`. A second header lands on the first.

**Accessibility floor: WCAG 2.2 AA.** Do not remove the visible focus ring. Icon-only buttons need `aria-label` (the components have them). `Icon`, `Skeleton` rows and decorative glyphs are `aria-hidden`, so meaning lives in adjacent text. Do not override `prefers-reduced-motion`: the components already stop all motion.

**Copy.** No em dashes anywhere. Realistic product copy and fake data (one module), never lorem ipsum, never a real customer.

**Icons.** Only the package's `Icon`. No emoji, no other icon pack.

## What Agentic does not have: labeled gaps

These have **no design yet**. Do not draw or invent them. If a screen needs one, mark a stand-in `data-nds-source="hand-built"` and list it in the prototype's own `GAPS.md` with what was needed and why.

- Approval gate (a human confirms an agent action)
- Tool-call trace
- Agent plan with progress
- Human and agent handoff
- Agent status and presence
- Undo
- Confidence indicator
- Error and "agent could not" states

The nearest real piece for each is in `references/design-system.md`, with why it does not count. Charts are tokens only (`--agentic-chart-1..5`). Modals, tooltips, toasts and form controls are not in Agentic: use the real Lyra components and label them `fallback`.

## Step 4: Audit and close the loop

1. Start the prototype, `list_targets`, open it in Chrome with `switch_tab({ url })` and `select_page`. After each change `reload_tab`; `close_tab` the tabs you opened when done.
2. Agentic as an audit target (`run_full_audit({ target: "chrome", system: "agentic" })`) comes from separate audit work and may not be in the install yet. If the call rejects `agentic`, run it with `system: "lyra"` and say plainly that the token check was against Lyra, which Agentic is built on. Read the gauge, the Components line and the layout health line.
3. Real components are recognized by `data-nds-source="agentic"`. The audit counts real, fallback and hand-built and warns about unlabeled elements; fix those first.
4. Fix in **source**, never with `convert_*` / `apply_*` / `fix_*`: those patch the live DOM and a reload discards them.
5. Re-audit. Stop at the target, or after three passes with no improvement, and report what is left. Audit dark too if the prototype has it. A token score is not a verdict: also report the component evidence and a screenshot you have looked at.

`design-system-agent` has the same loop with the cap and plateau rules written out.

## Library is read-only

Do not edit `agentic-ui` source or the vendored copy from a prototype. If a component's real API cannot do what is asked, say so, compose around it with Agentic parts, or tell the user it needs a change in `packages/agentic-ui/`. Do not patch around it with hand-written CSS or forked markup.

## Reference files

- `references/design-system.md`: tokens (light and dark), rules, gaps.
- `references/component-index.md`: every component, one line each, by group.
- `references/components/<Name>.md`: usage, don't and props for one component.

All generated from the package's JSDoc by `npm run gen:agentic-refs`. Do not edit them; change the source and regenerate.
