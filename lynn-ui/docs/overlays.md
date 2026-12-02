# Overlays and structure (group `overlays`, session S3)

One line per component: name, what it is for, Lyra or Agentic source it covers. All are Lynn-designed on Lynn tokens (behavior ported, styling not); none is validated against product designs yet.

| Component | What it is for | Covers |
| --- | --- | --- |
| `Modal` | Dialog with focus trap and return, Escape, scrim press, scroll lock, stacking, sizes, tones, confirm footer | Lyra Modal |
| `SidePanel` | Drawer: modal `overlay` from either edge, or non-modal `inline` region; optional keyboard and drag resize | Lyra Side Panel |
| `Popover` | Small floating panel on a trigger (click or hover) with flip and shift positioning and arrow | Lyra Popover |
| `InfoOverlay` | State laid over a region: loading, empty, no results, error, no permission | Lyra Info Overlay |
| `Menu` | Action menu: separators, labels, checkbox and radio items, submenus, arrows, Home, End, type-ahead | Lyra Menu |
| `Link` | Text link, real anchor or real button, external handling | Lyra Link |
| `Divider` | Hairline separator, horizontal or vertical, optional label | Lyra Divider |
| `ActionBar` | Bar for a temporary state with actions (bulk selection, running job), polite live region | Lyra Action Bar |
| `Panel` | Titled content panel with actions, footer, optional animated collapse | Lyra Panel |
| `Wizard` | Multi-step form flow: step list, per-step validation, disabled steps, focus and live announcements (parallel steps not built) | Lyra Wizard |
| `PageHeader` | Page top: back link or breadcrumb slot, title, badges, description, actions | Lyra page header pattern |
| `EmptyState` | Empty, no-results and error state: icon, title, sentence, action | Lyra empty-state pattern, Agentic EmptyState |
| `InlineNotice` | Dismissible, announced in-page notice, composed over `Alert` (Alert has no live role or close) | Lyra Inline Notification |

Internal, not exported: `components/Overlay/overlayKit.tsx` (portal host with theme copy, layer stack, scroll lock, presence, focus scope, positioning, small icon set) and `Overlay.css`.

Component-scoped custom properties (no Lynn token exists): `--lynn-overlay-z-modal`, `--lynn-overlay-z-anchored`, `--lynn-overlay-scrim`, `--lynn-overlay-shadow`, `--lynn-overlay-focus`, `--lynn-overlay-dur` (Overlay.css); `--lynn-modal-danger-fill`, `--lynn-modal-tone` (Modal); `--lynn-sidepanel-width` (SidePanel); `--lynn-float-arrow` (Popover, set from JS); `--lynn-actionbar-accent`; `--lynn-empty-accent`; `--lynn-infooverlay-scrim`; `--lynn-divider-line`, `--lynn-divider-gap`.
