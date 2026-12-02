# design-sync notes for lynn-ui

## Repo-specific setup
- No Storybook — package shape. Entry is `./dist/index.js` (already built via `npm run build` before syncing).
- `cfg.provider` is `ThemeProvider` with `defaultTheme: "lynn"` — every preview (including the floor cards) renders inside this wrapper.
- Real usage examples for almost every component already exist in `playground/registry.js` and `playground/app.js` — always check there before inventing composition from scratch.

## Known render warns (triaged, not new)
- None outstanding as of the first full sync.

## `overrides.<Name>.viewport` requires a central re-stamp
Adding any `overrides.<Name>` key other than `cardMode`/`primaryStory` (notably `viewport`) changes that component's graded-config hash relative to what's stamped in the last full build's manifest. `preview-rebuild.mjs` (the per-component tool subagents use) refuses to build a component whose override contract has drifted, with `[CONFIG_STALE]`. Only a full `package-build.mjs` run re-stamps the manifest and clears this.

Practical effect during a large fan-out: agents that only have `preview-rebuild.mjs`/`package-capture.mjs` (by design — they must never run the shared-bundle-rewriting `package-build.mjs`/`package-validate.mjs` in parallel) cannot land a `viewport` override themselves. Batch all such config overrides, then have the orchestrator run one full `package-build.mjs` + `package-validate.mjs` pass afterward to unblock them.

This is what happened on the first sync: `Nav`, `DocRail`, `AccessGate` needed `viewport` overrides (they're `position: fixed` in real usage and escape a normal card) and were blocked until the orchestrator ran a full rebuild. `Hero` avoided this by dropping `viewport` from its override (kept only `cardMode: "single"`, which doesn't trip the guard) and sizing itself via the preview's own inline style instead.

## ScrollArea preview gotcha
`ScrollArea`'s own root is `display:flex` with no set height — it does not inherit a height from an outer wrapping `<div>`. Pass `style={{ height: '100%' }}` directly to `<ScrollArea>` itself (inside a height-constrained parent), or it grows to fit its content instead of clipping/scrolling.

## Icon preview gotcha
Icons use `currentColor` and inherit whatever `color` their wrapper sets. The floor-card/preview surface is dark (`lynn` theme default), so a preview that hardcodes a dark wrapper `color` (assuming a light background) makes the icon nearly invisible — this reads to the render checker as "likely blank," which is misleading; it's a contrast bug, not a sizing bug. Fix: size the icon generously (28–48px) and set the wrapper's `color` to `var(--lynn-color-text, #fff)`.

## Cosmetic, not a bug
`ThemeProvider`'s `.lynn-root` always paints a full-row dark background (`background: var(--lynn-color-bg)`) regardless of a narrow child's own width — genuine product behavior (the real page is dark end-to-end), not a preview-authoring mistake. Don't "fix" the dark band around a narrow/fixed-width composition (e.g. a sidebar-shaped demo) by fighting this.

## Real component bugs found and fixed during this sync (not preview-only)
- `GaugeRing`: numeral/caption font sizes are fixed regardless of the `size` prop, so small `size` + long `format` text can overflow past the ring. Preview authoring worked around it by picking sizes/labels that fit; the component itself may want a responsive font-size formula in a future pass.
- `ToastViewport`: overriding its `style` with a custom `inset` doesn't clear the inherited `transform: translateX(-50%)` from its real fixed/centered CSS, so a well-intentioned "pin it inside this demo box" override renders the toast shifted half-off-screen. Previews now render it at its natural fixed/centered position instead of fighting the CSS.
- `Carousel`: fixed separately in `src/` (not a preview-only issue) — clicking a real link inside a slide silently failed to navigate because `setPointerCapture` was claimed on every `pointerdown`, and Chromium retargets the ending `click` to the capturing element even after release. Fixed to only capture once real drag movement is detected.

## Re-sync risks
- `overrides` in `.design-sync/config.json` currently holds `Nav`, `DocRail`, `AccessGate` (`cardMode: "single"` + a `viewport`), `Footer` (`cardMode: "column"`), and `Hero` (`cardMode: "single"`, no `viewport` — see above). Keep these when editing the file further; they're load-bearing for those components' cards to render sanely instead of escaping/collapsing.
- All ~71 components were authored fresh in one large parallel fan-out (6 agents, disjoint component sets) rather than incrementally — a future re-sync's diff should be small unless the package's real API surface changes.
- Font families (`Be Vietnam Pro`, `Fira Code`) are loaded via a remote `@import` (`[FONT_REMOTE]`), not shipped — this is intentional (the fonts are served by Google Fonts at runtime), not a gap to fix.

---

## Sync to the Design System artifact (2026-12-02): 172 components

Target is the artifact in `.design-sync/artifact.json` (the user's "Lynn (NiCE Designer Suite)" Design System artifact), not the old claude.ai/design project in `config.projectId`. The package grew from 71 to 172 components: 75 new ones from the unification groups (inputs, datetime, overlays, ai, shell), 26 more icons. The 71 earlier previews carried forward; all new ones were authored in this sync (3 solo, 6 parallel batches) and graded on the absolute rubric.

### Environment
- No Chromium in the playwright cache. The render check and capture run against the installed Edge via `DS_CHROMIUM_PATH="/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"` (supported by package-validate and package-capture). `playwright` is installed in `.ds-sync` with `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`.
- The artifact's saved `listing.txt` and `files.json` must come from the same version, and a failed `anchor --fetched` clears them: save both, then run it once, immediately.

### Preview authoring rules learned (for any new component)
- Read `ds-bundle/components/general/<Name>/<Name>.prompt.md` for the real props first. Most inputs are controlled (`value` + `onChange`): TextField has no `defaultValue`; NumberField `value` is `number | undefined` (pass `n ?? undefined`); Select/ToggleGroup `onChange` types are `string | string[]` (cast); pickers take `value` as `string | undefined`; date ranges are `{start, end}`. Use fixed dates and fixed numbers, never `new Date()` or random.
- TextField must not be wrapped in FormField (its docs say so); use Autocomplete as the control in FormField stories. Group children go inside RadioGroup/CheckboxGroup, wrapped in `<FormField group>`. AttentionItem renders an `li`, so wrap it in a `ul`. ChipGroup removal needs a `useState` items array. QueryBuilder rule and operator ids must match its table. Tree needs `aria-label`.
- Streaming states: `animated={false}` on StreamingText; UndoBar `duration={0}` for a static bar.
- Keep wrapper widths at 600px or less (the card clips wider content). Charts, AppShell and Sidebar need an explicit width and height on the wrapper. `.lynn-root` always paints a dark band as wide as the content; the white remainder of the cell is normal.
- Config overrides in use: Modal `single 900x640`, AppShell `single 1000x700`, FilterBar `column`, plus the earlier Nav, DocRail, AccessGate, Footer, Hero, CursorGlow, ToastViewport entries.
- macOS: `sed -i` needs `-i ''`; use python or perl for edits.

### Known limits (previews, not bugs)
- DatePicker, DateRangePicker, DateTimePicker, TimePicker, Select and Autocomplete have no `open` prop, so their popups (calendar, presets, time list, listbox) are not in any card. Showing them would need a harness that clicks the trigger plus a `single` card with a viewport.
- Menu and Popover drop shadows bleed slightly past the dark band onto the white card; Popover with `defaultOpen` auto-focuses its close button, so the Help cell shows a focus ring (cosmetic).
- HandoffBanner in the requested and waiting states shows a "?" avatar without `personName` (the honest state).

### Component fix made during this sync
- `FilterBar`: each Dropdown inherited `width: 100%` from `.lynn-dropdown`, so every filter took its own row. Fixed in `src/components/FilterBar/FilterBar.css` (`.lynn-filterbar-dd { width: auto; flex: 0 1 200px; }`), rebuilt `dist/`.
- Possible bug, not investigated: BreadcrumbBar's actions sit mid-bar instead of right-aligned in the WithActions cell (may depend on width).

### Re-sync risks
- 101 of the 172 previews were authored in one sync by parallel helpers from the prompt docs; a re-sync diff should be small unless the API changes, but any prop rename in the five unification groups will break its preview.
- `conventions.md` still describes only the original components (verified: every name in it still exists). It says nothing about forms, overlays, AI surfaces, the app shell or charts.
- Agent states (ApprovalGate, ToolCallTrace, AgentPlan, HandoffBanner, AgentStatus, ConfidenceMeter, UndoBar, AgentError) are Lynn-designed and not validated against product designs; their previews do not claim otherwise.
- The old claude.ai/design project closes on 2026-12-14; `projectId` in config.json is kept only for history.

### Guidelines glob (2026-12-02)
`guidelinesGlob` is narrowed to `docs/guides/**/*.md` and `guides/**/*.md` on purpose. The default also matches `docs/*.md`, and `lynn-ui/docs/{ai,datetime,inputs,overlays,shell}.md` are integrator working notes ("one line per component for the library tables"), not guidance for building with Lynn, so a design agent should not read them as guidelines. There are no real guide files yet; the artifact therefore ships without a `guidelines/` folder from this sync.

### Published to the artifact (2026-12-02)
Published 352 files to `.design-sync/artifact.json`'s artifact in 3 calls (254 + 98 + the closing index and record); `check` reported 352 of 352 the same, 0 differing. The page is now `"editing": "code"` (read-only on claude.ai): change the code and re-run `/design-sync`. The 148 files made in Claude chat were replaced with the user's yes (take-over); 345 older files from that layout were left alone and still sit beside the new ones: `project/_ds_bundle.js|css`, `_ds_manifest.json`, `_preview/*.js`, `components/general/**` (the old `.d.ts`, `.html`, `.jsx`, `.prompt.md` per component), `assets/notes/*`, `migration-map.json`, `manifest.json`, `styles.css`, `components/Cover/preview.html`. They do not match the new build and can confuse a design agent; remove them in a deliberate clean-up.

How the publish behaves (so the next run is faster): every `resync.mjs` or `artifact-publish.mjs` run clears the saved artifact state in `.design-sync/.cache/artifact/`. Fetch it right before each plan or check: the `Published files of ...` header line (listing.txt), `_files.json` (files.json), `project/design-system.json` (index.json) and, after a first publish, `project/_ds_sync.json` (record.json), then run with `--fetched` at once. Relative `from` paths in a publish resolve from the shell's current folder: `cd` to the repo root first. Plan flags needed on this artifact: `--read-only` and `--take-over <code>` (the code changes if the set of foreign files changes).

Reading before publishing: the publish rules require every file to be read first. For this sync eleven helpers read all 351 files (about 2.9 MB); after a source-comment cleanup the changed notes, README, bundle and types were re-read as diffs. A re-sync can read only the diff against `ds-bundle/.artifact/` of the previous run (keep a copy before rebuilding).

### Known issues left for later
- Tokens page: the converter lists one theme named `light` whose values are Lynn's dark palette, because Lynn declares themes as `[data-lynn-theme=...]`, which the converter does not recognize (`[THEME_SKIPPED]`). The README says three modes. Fix in the library by also declaring the themes under `[data-theme="<id>"]`.
- Usage notes: all 43+ Icon notes are identical boilerplate; ToastViewport's note never explains `useToast()`; some prop lines are cut off by the generator; `index.d.ts` uses React types it never imports.
- Previews: the Avatar preview uses the owner's real name as an accessible label and RoadmapItemCard/Timeline show an "EM" chip; the Carousel preview loads four images from picsum.photos; the AccessGate preview checks a demo code.
- `conventions.md` header shows npm-style imports; in the artifact components load from `window.LynnUi`.
