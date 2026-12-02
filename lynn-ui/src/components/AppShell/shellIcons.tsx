/*!
 * Internal Tabler-style outline icons for the shell group (24x24, stroke 2,
 * round caps, `currentColor`). Kept here rather than in `src/icons` because
 * that file is shared. Not re-exported from the package. Every icon is
 * `aria-hidden`; the control that holds it carries the accessible name.
 */
import type { ReactNode } from 'react';

function svg(size: number, children: ReactNode, className?: string) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

export interface ShellIconProps {
  size?: number;
  className?: string;
}

export const ShellIcon = {
  Menu: ({ size = 18, className }: ShellIconProps) =>
    svg(size, <path d="M4 6h16M4 12h16M4 18h16" />, className),
  Close: ({ size = 16, className }: ShellIconProps) =>
    svg(size, <path d="M18 6l-12 12M6 6l12 12" />, className),
  Bell: ({ size = 18, className }: ShellIconProps) =>
    svg(
      size,
      <>
        <path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />
        <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
      </>,
      className
    ),
  Help: ({ size = 18, className }: ShellIconProps) =>
    svg(
      size,
      <>
        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        <path d="M12 17v.01" />
        <path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4" />
      </>,
      className
    ),
  Apps: ({ size = 18, className }: ShellIconProps) =>
    svg(
      size,
      <>
        <path d="M4 4h6v6h-6z" />
        <path d="M14 4h6v6h-6z" />
        <path d="M4 14h6v6h-6z" />
        <path d="M14 14h6v6h-6z" />
      </>,
      className
    ),
  ChevronRight: ({ size = 14, className }: ShellIconProps) =>
    svg(size, <path d="M9 6l6 6l-6 6" />, className),
  ChevronLeft: ({ size = 14, className }: ShellIconProps) =>
    svg(size, <path d="M15 6l-6 6l6 6" />, className),
  ChevronDown: ({ size = 14, className }: ShellIconProps) =>
    svg(size, <path d="M6 9l6 6l6 -6" />, className),
  ChevronsLeft: ({ size = 16, className }: ShellIconProps) =>
    svg(size, <path d="M11 7l-5 5l5 5M17 7l-5 5l5 5" />, className),
  ChevronsRight: ({ size = 16, className }: ShellIconProps) =>
    svg(size, <path d="M7 7l5 5l-5 5M13 7l5 5l-5 5" />, className),
  Dots: ({ size = 16, className }: ShellIconProps) =>
    svg(
      size,
      <>
        <path d="M5 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
        <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
        <path d="M17 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
      </>,
      className
    ),
  Plus: ({ size = 14, className }: ShellIconProps) =>
    svg(size, <path d="M12 5v14M5 12h14" />, className),
  Filter: ({ size = 14, className }: ShellIconProps) =>
    svg(
      size,
      <path d="M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227" />,
      className
    ),
  ArrowUp: ({ size = 12, className }: ShellIconProps) =>
    svg(size, <path d="M12 5v14M18 11l-6 -6l-6 6" />, className),
  ArrowDown: ({ size = 12, className }: ShellIconProps) =>
    svg(size, <path d="M12 5v14M18 13l-6 6l-6 -6" />, className),
  Minus: ({ size = 12, className }: ShellIconProps) =>
    svg(size, <path d="M5 12h14" />, className),
  Check: ({ size = 12, className }: ShellIconProps) =>
    svg(size, <path d="M5 12l5 5l10 -10" />, className),
  Home: ({ size = 16, className }: ShellIconProps) =>
    svg(
      size,
      <>
        <path d="M5 12l-2 0l9 -9l9 9l-2 0" />
        <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" />
        <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />
      </>,
      className
    ),
  Bookmark: ({ size = 16, className }: ShellIconProps) =>
    svg(size, <path d="M9 4h6a2 2 0 0 1 2 2v14l-5 -3l-5 3v-14a2 2 0 0 1 2 -2" />, className),
  Dot: ({ size = 16, className }: ShellIconProps) =>
    svg(size, <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />, className),
  Columns: ({ size = 14, className }: ShellIconProps) =>
    svg(
      size,
      <>
        <path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" />
        <path d="M12 4v16" />
      </>,
      className
    ),
  Inbox: ({ size = 28, className }: ShellIconProps) =>
    svg(
      size,
      <>
        <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
        <path d="M4 13h3l3 3h4l3 -3h3" />
      </>,
      className
    ),
};
