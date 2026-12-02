import { useEffect, useId, useRef, useState } from 'react';
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent,
  ReactNode,
  RefObject,
} from 'react';
import type { Placement } from '../Overlay/overlayKit.js';
import {
  IconCheckSmall,
  IconChevronRight,
  OverlayPortal,
  cx,
  useControllable,
  useFloating,
  useFocusScope,
  usePresence,
  useTriggerAria,
} from '../Overlay/overlayKit.js';

export interface MenuActionItem {
  type?: 'item' | 'checkbox' | 'radio';
  /** Stable id. Passed to `onSelect`. */
  id: string;
  label: ReactNode;
  /** Leading icon node. Decorative (`aria-hidden`). */
  icon?: ReactNode;
  /** Right-aligned hint such as `Cmd+K`. Display only, it binds nothing. */
  shortcut?: string;
  /** One line under the label. */
  description?: ReactNode;
  /** Stays focusable and announced, but does nothing. */
  disabled?: boolean;
  /** Destructive styling (coral). Pair it with a confirm step. */
  danger?: boolean;
  /** Renders an anchor. Selecting it follows the link. */
  href?: string;
  /** `checkbox` and `radio` items only. You own the state. */
  checked?: boolean;
  /** Keep the menu open after selecting (multi-toggle menus). */
  keepOpen?: boolean;
  onSelect?: () => void;
  /** A nested menu. The item opens it instead of selecting. */
  items?: MenuItem[];
}

export interface MenuSeparatorItem {
  type: 'separator';
}

export interface MenuLabelItem {
  type: 'label';
  label: ReactNode;
}

export type MenuItem = MenuActionItem | MenuSeparatorItem | MenuLabelItem;

export interface MenuProps {
  /** The control that opens the menu. A real `Button` or DOM element. */
  children: ReactNode;
  items: MenuItem[];
  /** Accessible name for the menu. Required when the trigger is icon-only. */
  ariaLabel?: string;
  /** Called with the item id on every selection, after the item's own handler. */
  onSelect?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Default `bottom-start`. Flips and shifts to stay in the viewport. */
  placement?: Placement;
  /** Minimum menu width in px. Default 200. */
  minWidth?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * An action menu.
 *
 * Portaled, themed and positioned with its own collision handling. Keyboard:
 * Enter, Space or Arrow Down on the trigger opens it (Arrow Up opens at the
 * last item); inside, Arrow Up and Down move (wrapping), Home and End jump,
 * typing a letter jumps to the next match, Enter or Space selects, Arrow
 * Right opens a submenu and Arrow Left closes it, Escape closes the top menu
 * and returns focus to the trigger, Tab closes everything. Items use
 * `menuitem`, `menuitemcheckbox` and `menuitemradio` with real focus, not
 * `aria-activedescendant`.
 *
 * Usage: describe the menu as data in `items`. Group related actions with a
 * `{ type: 'separator' }` and name a group with `{ type: 'label' }`. Put the
 * destructive action last, marked `danger`. Nest with an item's `items`, one
 * level is plenty. A `checkbox` or `radio` item reads its `checked` from you;
 * flip your state in `onSelect`.
 *
 * Don't: don't use it to choose a value for a form field (that is
 * `Dropdown`), for page navigation (use links), or for content that is not a
 * list of actions. Don't hide the only way to do something in a menu with no
 * visible trigger label, and give an icon-only trigger an `aria-label`.
 */
export function Menu(props: MenuProps) {
  const {
    children,
    items,
    ariaLabel,
    onSelect,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    placement = 'bottom-start',
    minWidth = 200,
    className,
    style,
  } = props;

  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const returnRef = useRef<HTMLElement | null>(null);
  const [via, setVia] = useState<'keyboard' | 'pointer'>('pointer');
  const [edge, setEdge] = useState<'first' | 'last'>('first');
  const id = useId();
  const { mounted, shown } = usePresence(open, 120);

  useTriggerAria(wrapRef, { open, popup: 'menu', controls: id });

  useEffect(() => {
    returnRef.current =
      wrapRef.current?.querySelector<HTMLElement>('button, a[href], [tabindex]') ?? null;
  }, [open]);

  const onClick = (event: MouseEvent<HTMLSpanElement>) => {
    if (event.target === event.currentTarget) return;
    // `detail` is 0 for a click synthesized from Enter or Space.
    setVia(event.detail === 0 ? 'keyboard' : 'pointer');
    setEdge('first');
    setOpen(!open);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLSpanElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    setVia('keyboard');
    setEdge(event.key === 'ArrowUp' ? 'last' : 'first');
    setOpen(true);
  };

  return (
    <>
      <span
        ref={wrapRef}
        className="lynn-menu-anchor"
        onClick={onClick}
        onKeyDown={onKeyDown}
      >
        {children}
      </span>
      {mounted ? (
        <MenuList
          id={id}
          level={0}
          open={open}
          shown={shown}
          items={items}
          ariaLabel={ariaLabel}
          anchor={() => wrapRef.current}
          placement={placement}
          minWidth={minWidth}
          className={className}
          style={style}
          focusEdge={via === 'keyboard' ? edge : null}
          returnRef={returnRef}
          rootTrigger={() => wrapRef.current}
          closeAll={() => setOpen(false)}
          closeSelf={() => setOpen(false)}
          onPick={(item) => {
            item.onSelect?.();
            onSelect?.(item.id);
          }}
        />
      ) : null}
    </>
  );
}

interface MenuListProps {
  id?: string;
  level: number;
  open: boolean;
  shown: boolean;
  items: MenuItem[];
  ariaLabel?: string;
  anchor: () => HTMLElement | null;
  placement: Placement;
  minWidth: number;
  className?: string;
  style?: CSSProperties;
  /** Focus an item on open (keyboard), or leave focus on the list (pointer). */
  focusEdge: 'first' | 'last' | null;
  returnRef?: RefObject<HTMLElement | null>;
  rootTrigger: () => HTMLElement | null;
  closeAll: () => void;
  closeSelf: () => void;
  onPick: (item: MenuActionItem) => void;
}

function MenuList(props: MenuListProps) {
  const { open, anchor, rootTrigger, closeAll, closeSelf } = props;
  return (
    <OverlayPortal
      active={open}
      layer={{
        kind: 'anchored',
        escape: open,
        outside: open,
        trigger: anchor,
        tabReturn: rootTrigger,
        dismiss: (reason) => {
          // Tab leaves the whole menu; Escape and outside peel one level.
          if (reason === 'tab') closeAll();
          else closeSelf();
        },
      }}
    >
      <MenuSurface {...props} />
    </OverlayPortal>
  );
}

function MenuSurface(props: MenuListProps) {
  const {
    id,
    level,
    open,
    shown,
    items,
    ariaLabel,
    anchor,
    placement,
    minWidth,
    className,
    style,
    focusEdge,
    returnRef,
    rootTrigger,
    closeAll,
    closeSelf,
    onPick,
  } = props;

  const ref = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const typed = useRef({ buffer: '', timer: 0 });
  const subTimer = useRef(0);

  const { position, style: floatStyle } = useFloating({
    open: true,
    anchor,
    floatingRef: ref,
    placement: level === 0 ? placement : 'right-start',
    offset: level === 0 ? 6 : 2,
  });

  useFocusScope(open, ref, {
    returnFocus: returnRef,
    // Pointer-opened root menus leave focus on the list so no item looks
    // pre-selected; submenus and keyboard opens focus an item.
    skipInitialFocus: true,
  });

  const actionIndex: number[] = [];
  items.forEach((item, i) => {
    if (item.type !== 'separator' && item.type !== 'label') actionIndex.push(i);
  });

  const focusAt = (n: number) => {
    const count = actionIndex.length;
    if (count === 0) return;
    const target = itemRefs.current[actionIndex[((n % count) + count) % count]!];
    target?.focus({ preventScroll: true });
  };
  const currentN = () => {
    const active = document.activeElement;
    return actionIndex.findIndex((i) => itemRefs.current[i] === active);
  };

  // Place focus once the menu has a position (it is `visibility: hidden`
  // until then and hidden elements cannot take focus).
  const placed = position != null;
  useEffect(() => {
    if (!placed) return;
    if (focusEdge === 'first') focusAt(0);
    else if (focusEdge === 'last') focusAt(actionIndex.length - 1);
    else ref.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placed]);

  useEffect(
    () => () => {
      window.clearTimeout(typed.current.timer);
      window.clearTimeout(subTimer.current);
    },
    [],
  );

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    // React bubbles synthetic events out of a submenu's portal into this
    // list; only act on keys that really happened inside this list.
    if (!event.currentTarget.contains(event.target as Node)) return;
    const n = currentN();
    const key = event.key;
    if (key === 'ArrowDown') {
      event.preventDefault();
      focusAt(n < 0 ? 0 : n + 1);
    } else if (key === 'ArrowUp') {
      event.preventDefault();
      focusAt(n < 0 ? actionIndex.length - 1 : n - 1);
    } else if (key === 'Home') {
      event.preventDefault();
      focusAt(0);
    } else if (key === 'End') {
      event.preventDefault();
      focusAt(actionIndex.length - 1);
    } else if (key === 'ArrowRight') {
      const item = n >= 0 ? (items[actionIndex[n]!] as MenuActionItem) : null;
      if (item?.items) {
        event.preventDefault();
        setOpenSub(item.id);
      }
    } else if (key === 'ArrowLeft' && level > 0) {
      event.preventDefault();
      event.stopPropagation();
      closeSelf();
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey && key !== ' ') {
      const t = typed.current;
      window.clearTimeout(t.timer);
      t.buffer += key.toLowerCase();
      t.timer = window.setTimeout(() => (t.buffer = ''), 500);
      const start = t.buffer.length > 1 ? Math.max(n, 0) : n + 1;
      for (let step = 0; step < actionIndex.length; step += 1) {
        const k = (((start + step) % actionIndex.length) + actionIndex.length) % actionIndex.length;
        const el = itemRefs.current[actionIndex[k]!];
        if (el?.textContent?.trim().toLowerCase().startsWith(t.buffer)) {
          el.focus({ preventScroll: true });
          break;
        }
      }
    }
  };

  const select = (item: MenuActionItem) => {
    if (item.disabled) return;
    if (item.items) {
      setOpenSub(item.id);
      return;
    }
    onPick(item);
    if (!item.keepOpen) closeAll();
  };

  return (
    <div
      ref={ref}
      id={id}
      className={cx('lynn-menu', className)}
      style={{ ...floatStyle, minWidth, ...style }}
      role="menu"
      aria-label={ariaLabel}
      aria-orientation="vertical"
      tabIndex={-1}
      data-side={position?.side ?? 'bottom'}
      data-state={shown && position ? 'open' : 'closed'}
      onKeyDown={onKeyDown}
    >
      {items.map((item, index) => {
        if (item.type === 'separator') {
          return <div key={`sep-${index}`} className="lynn-menu-separator" role="separator" />;
        }
        if (item.type === 'label') {
          return (
            <div key={`label-${index}`} className="lynn-menu-label" role="presentation">
              {item.label}
            </div>
          );
        }
        const role =
          item.type === 'checkbox'
            ? 'menuitemcheckbox'
            : item.type === 'radio'
              ? 'menuitemradio'
              : 'menuitem';
        const hasSub = item.items != null;
        const subOpen = hasSub && openSub === item.id;
        const common = {
          ref: (el: HTMLElement | null) => {
            itemRefs.current[index] = el;
          },
          className: cx(
            'lynn-menu-item',
            item.danger && 'lynn-menu-item-danger',
            subOpen && 'lynn-menu-item-open',
          ),
          role,
          tabIndex: -1,
          'aria-disabled': item.disabled || undefined,
          'aria-checked': item.type === 'checkbox' || item.type === 'radio' ? !!item.checked : undefined,
          'aria-haspopup': hasSub ? ('menu' as const) : undefined,
          'aria-expanded': hasSub ? subOpen : undefined,
          onMouseEnter: (e: MouseEvent<HTMLElement>) => {
            if (!item.disabled) e.currentTarget.focus({ preventScroll: true });
            window.clearTimeout(subTimer.current);
            if (hasSub && !item.disabled) {
              subTimer.current = window.setTimeout(() => setOpenSub(item.id), 140);
            } else if (openSub != null) {
              subTimer.current = window.setTimeout(() => setOpenSub(null), 140);
            }
          },
        };
        const inner = (
          <>
            <span className="lynn-menu-mark" aria-hidden="true">
              {item.type === 'checkbox' || item.type === 'radio'
                ? item.checked
                  ? item.type === 'radio'
                    ? <span className="lynn-menu-radio-dot" />
                    : <IconCheckSmall size={14} />
                  : null
                : item.icon}
            </span>
            <span className="lynn-menu-text">
              <span className="lynn-menu-label-text">{item.label}</span>
              {item.description != null ? (
                <span className="lynn-menu-desc">{item.description}</span>
              ) : null}
            </span>
            {item.shortcut ? <kbd className="lynn-menu-shortcut">{item.shortcut}</kbd> : null}
            {hasSub ? (
              <span className="lynn-menu-chevron" aria-hidden="true">
                <IconChevronRight size={14} />
              </span>
            ) : null}
          </>
        );
        return (
          <div key={item.id} className="lynn-menu-row">
            {item.href != null && !item.disabled ? (
              <a
                {...common}
                href={item.href}
                onClick={() => {
                  onPick(item);
                  closeAll();
                }}
              >
                {inner}
              </a>
            ) : (
              <button
                {...common}
                type="button"
                onClick={() => select(item)}
              >
                {inner}
              </button>
            )}
            {subOpen ? (
              <MenuList
                level={level + 1}
                open
                shown
                items={item.items!}
                ariaLabel={typeof item.label === 'string' ? item.label : undefined}
                anchor={() => itemRefs.current[index] ?? null}
                placement="right-start"
                minWidth={minWidth}
                focusEdge="first"
                rootTrigger={rootTrigger}
                closeAll={closeAll}
                closeSelf={() => setOpenSub(null)}
                onPick={onPick}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
