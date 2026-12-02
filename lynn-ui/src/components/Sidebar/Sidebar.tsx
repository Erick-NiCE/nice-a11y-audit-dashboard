import { useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { ShellIcon } from '../AppShell/shellIcons.js';
import { useAppShell } from '../AppShell/shellContext.js';
import { Tooltip } from '../Tooltip/Tooltip.js';

export interface SidebarItem {
  /** Stable id, handed to `onSelect`. */
  id: string;
  label: string;
  /** Leading icon node (for example a Lynn `Icon...`). Shown alone when the rail is collapsed. */
  icon?: ReactNode;
  /** Marks the current page (`aria-current="page"`). */
  active?: boolean;
  /** Link target. Omit to render a button and handle `onSelect`. Ignored when the item has `children`. */
  href?: string;
  /** Trailing node, for example a count `Badge`. Hidden when collapsed. */
  badge?: ReactNode;
  /** Child items, in a collapsible subtree. */
  children?: SidebarItem[];
  /** Whether the subtree starts open. Seeded once. */
  defaultOpen?: boolean;
}

export interface SidebarSection {
  id: string;
  /** Section heading. Omit for an unlabeled top group. */
  label?: string;
  items: SidebarItem[];
}

export interface SidebarProps {
  /** The main navigation sections. */
  sections: SidebarSection[];
  /** Saved items (views, searches), under their own heading. */
  savedItems?: SidebarItem[];
  /** Heading for `savedItems`. Default "Saved". */
  savedLabel?: string;
  /** Items shared with the user, under their own heading. */
  sharedItems?: SidebarItem[];
  /** Heading for `sharedItems`. Default "Shared with me". */
  sharedLabel?: string;
  /** Called with the item id when a button item is chosen. */
  onSelect?: (id: string) => void;
  /** Collapse to icons. Defaults to the enclosing `AppShell`'s state. */
  collapsed?: boolean;
  /** Show the collapse toggle at the foot. Defaults on inside an `AppShell` on wide screens. */
  collapsible?: boolean;
  /** Accessible name of the navigation landmark. Default "Primary". */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

interface ItemProps {
  item: SidebarItem;
  depth: number;
  collapsed: boolean;
  onActivate: (item: SidebarItem) => void;
  expandRail: () => void;
}

function Item({ item, depth, collapsed, onActivate, expandRail }: ItemProps) {
  const [open, setOpen] = useState(!!item.defaultOpen || hasActive(item));
  const subId = useId();
  const kids = item.children;
  const classes = [
    'lynn-sidebar-item',
    item.active ? 'lynn-sidebar-item-active' : null,
    depth > 0 ? 'lynn-sidebar-item-child' : null,
  ]
    .filter(Boolean)
    .join(' ');

  const body = (
    <>
      <span className="lynn-sidebar-icon">{item.icon ?? <ShellIcon.Dot size={14} />}</span>
      <span className="lynn-sidebar-label">{item.label}</span>
      {item.badge ? <span className="lynn-sidebar-badge">{item.badge}</span> : null}
      {kids?.length ? (
        <span className="lynn-sidebar-caret" data-open={open || undefined}>
          <ShellIcon.ChevronRight size={14} />
        </span>
      ) : null}
    </>
  );

  let control: ReactNode;
  if (kids?.length) {
    control = (
      <button
        type="button"
        className={classes}
        aria-expanded={open}
        aria-controls={subId}
        aria-label={collapsed ? item.label : undefined}
        onClick={() => {
          if (collapsed) {
            expandRail();
            setOpen(true);
          } else setOpen(!open);
        }}
      >
        {body}
      </button>
    );
  } else if (item.href) {
    control = (
      <a
        className={classes}
        href={item.href}
        aria-current={item.active ? 'page' : undefined}
        aria-label={collapsed ? item.label : undefined}
        onClick={() => onActivate(item)}
      >
        {body}
      </a>
    );
  } else {
    control = (
      <button
        type="button"
        className={classes}
        aria-current={item.active ? 'page' : undefined}
        aria-label={collapsed ? item.label : undefined}
        onClick={() => onActivate(item)}
      >
        {body}
      </button>
    );
  }

  return (
    <li className="lynn-sidebar-li">
      {collapsed && depth === 0 ? <Tooltip label={item.label} side="right">{control}</Tooltip> : control}
      {kids?.length && open && !collapsed ? (
        <ul id={subId} className="lynn-sidebar-sub">
          {kids.map((k) => (
            <Item key={k.id} item={k} depth={depth + 1} collapsed={collapsed} onActivate={onActivate} expandRail={expandRail} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function hasActive(item: SidebarItem): boolean {
  return !!item.children?.some((c) => c.active || hasActive(c));
}

/**
 * The left navigation rail: labeled sections, collapsible subtrees, saved and
 * shared items, and a collapse-to-icons toggle.
 *
 * Lynn-designed from the Agentic `Sidebar` and Lyra's app-shell pattern, not
 * yet validated against product designs. It is a real `nav` landmark of links
 * and buttons (Tab moves through every item, Enter or Space activates, a
 * subtree toggle announces `aria-expanded`), the current page carries
 * `aria-current="page"` and a left bar as well as a tint, and when collapsed
 * each icon keeps its text as an accessible name and a tooltip. Inside an
 * `AppShell` at phone width it lives in the drawer and closes on selection.
 *
 * Usage: place it as `AppShell`'s `sidebar`. Give every item an `icon` so the
 * collapsed rail stays legible, give link items an `href` and button items an
 * `onSelect` handler, and keep subtrees to one level.
 *
 * Don't: don't nest subtrees deeper than two levels, and don't rely on `badge`
 * for anything essential: it is hidden when the rail is collapsed. Items with
 * `children` are toggles only; their `href` is ignored.
 */
export function Sidebar(props: SidebarProps) {
  const {
    sections,
    savedItems,
    savedLabel = 'Saved',
    sharedItems,
    sharedLabel = 'Shared with me',
    onSelect,
    collapsed: collapsedProp,
    collapsible,
    ariaLabel = 'Primary',
    className,
    style,
  } = props;
  const shell = useAppShell();
  const collapsed = collapsedProp ?? shell?.collapsed ?? false;
  const canToggle = collapsible ?? (shell != null && !shell.drawer);

  const onActivate = (item: SidebarItem) => {
    onSelect?.(item.id);
    if (shell?.drawer) shell.setOpen(false);
  };
  const expandRail = () => shell?.setCollapsed(false);

  const all: SidebarSection[] = [...sections];
  if (savedItems?.length)
    all.push({
      id: '__saved',
      label: savedLabel,
      items: savedItems.map((s) => ({ ...s, icon: s.icon ?? <ShellIcon.Bookmark /> })),
    });
  if (sharedItems?.length) all.push({ id: '__shared', label: sharedLabel, items: sharedItems });

  const classes = ['lynn-sidebar', collapsed ? 'lynn-sidebar-collapsed' : null, className]
    .filter(Boolean)
    .join(' ');

  return (
    <nav className={classes} style={style} aria-label={ariaLabel}>
      <div className="lynn-sidebar-scroll">
        {all.map((section) => (
          <section className="lynn-sidebar-section" key={section.id} aria-label={section.label}>
            {section.label ? (
              <h2 className="lynn-sidebar-heading">{section.label}</h2>
            ) : null}
            <ul className="lynn-sidebar-list">
              {section.items.map((item) => (
                <Item key={item.id} item={item} depth={0} collapsed={collapsed} onActivate={onActivate} expandRail={expandRail} />
              ))}
            </ul>
          </section>
        ))}
      </div>
      {canToggle ? (
        <button
          type="button"
          className="lynn-sidebar-toggle"
          aria-pressed={collapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => shell?.setCollapsed(!collapsed)}
        >
          {collapsed ? <ShellIcon.ChevronsRight /> : <ShellIcon.ChevronsLeft />}
          <span className="lynn-sidebar-label">Collapse</span>
        </button>
      ) : null}
    </nav>
  );
}
