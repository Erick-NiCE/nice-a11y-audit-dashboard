/*! Internal to DataTable: a tiny fixed-position menu (role="menu") used by the
 *  column menu and the Columns picker. Fixed so the table's own scroll
 *  container cannot clip it. Not exported from the package. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode, RefObject } from 'react';
import { ShellIcon } from '../AppShell/shellIcons.js';

export interface MenuItem {
  key: string;
  label: ReactNode;
  onSelect: () => void;
  /** Renders as a checkbox item. */
  checked?: boolean;
  disabled?: boolean;
  /** Keep the menu open after choosing (for toggles). */
  keepOpen?: boolean;
  icon?: ReactNode;
}

export function FloatingMenu(props: {
  anchorRef: RefObject<HTMLElement>;
  items: MenuItem[];
  onClose: () => void;
  label: string;
  align?: 'start' | 'end';
}) {
  const { anchorRef, items, onClose, label, align = 'start' } = props;
  const menuRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  useLayoutEffect(() => {
    const a = anchorRef.current?.getBoundingClientRect();
    const m = menuRef.current?.getBoundingClientRect();
    if (!a) return;
    const w = m?.width ?? 180;
    let left = align === 'end' ? a.right - w : a.left;
    left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
    setPos({ top: a.bottom + 4, left });
  }, [anchorRef, align]);

  useEffect(() => {
    menuRef.current?.querySelector<HTMLElement>('[role^="menuitem"]:not([disabled])')?.focus();
    const down = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !anchorRef.current?.contains(t)) onClose();
    };
    const dismiss = () => onClose();
    document.addEventListener('mousedown', down);
    window.addEventListener('resize', dismiss);
    window.addEventListener('scroll', dismiss, true);
    return () => {
      document.removeEventListener('mousedown', down);
      window.removeEventListener('resize', dismiss);
      window.removeEventListener('scroll', dismiss, true);
    };
  }, [anchorRef, onClose]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const els = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([disabled])') ?? []
    );
    const cur = els.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') els[(cur + 1) % els.length]?.focus();
    else if (e.key === 'ArrowUp') els[(cur - 1 + els.length) % els.length]?.focus();
    else if (e.key === 'Home') els[0]?.focus();
    else if (e.key === 'End') els[els.length - 1]?.focus();
    else if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      anchorRef.current?.focus();
      return;
    } else if (e.key === 'Tab') {
      onClose();
      return;
    } else return;
    e.preventDefault();
  };

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label={label}
      className="lynn-data-table-menu"
      style={{ top: pos?.top ?? -9999, left: pos?.left ?? -9999 }}
      onKeyDown={onKeyDown}
    >
      {items.map((it) => (
        <button
          key={it.key}
          type="button"
          role={it.checked !== undefined ? 'menuitemcheckbox' : 'menuitem'}
          aria-checked={it.checked}
          disabled={it.disabled}
          tabIndex={-1}
          className="lynn-data-table-menu-item"
          onClick={() => {
            it.onSelect();
            if (!it.keepOpen) {
              onClose();
              anchorRef.current?.focus();
            }
          }}
        >
          <span className="lynn-data-table-menu-mark" aria-hidden="true">
            {it.checked ? <ShellIcon.Check size={14} /> : it.icon ?? null}
          </span>
          {it.label}
        </button>
      ))}
    </div>
  );
}
