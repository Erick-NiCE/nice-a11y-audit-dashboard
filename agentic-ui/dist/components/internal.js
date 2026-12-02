import { jsx as _jsx } from "react/jsx-runtime";
/** Join class names, dropping falsy values. */
export function cx(...parts) {
    return parts.filter(Boolean).join(' ');
}
/** The audit contract: every real Agentic component's root carries this attribute. */
export const SRC = { 'data-nds-source': 'agentic' };
const PATHS = {
    sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z',
    send: 'M12 19V5M5 12l7-7 7 7',
    stop: 'M7 7h10v10H7z',
    'chevron-down': 'M6 9l6 6 6-6',
    'chevron-right': 'M9 6l6 6-6 6',
    'chevron-up': 'M6 15l6-6 6 6',
    copy: 'M9 9h10v10H9zM5 15V5h10',
    retry: 'M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5',
    'thumb-up': 'M7 11v9H4v-9h3zM7 11l4-7c1.5 0 2.5 1 2.2 2.6L12.7 9H19a2 2 0 0 1 2 2.3l-1 6A2 2 0 0 1 18 19H7',
    'thumb-down': 'M17 13V4h3v9h-3zM17 13l-4 7c-1.5 0-2.5-1-2.2-2.6l.5-2.4H5a2 2 0 0 1-2-2.3l1-6A2 2 0 0 1 6 5h11',
    refresh: 'M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5',
    bell: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2zM10 21h4',
    help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01',
    apps: 'M5 5h4v4H5zM15 5h4v4h-4zM5 15h4v4H5zM15 15h4v4h-4z',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3',
    plus: 'M12 5v14M5 12h14',
    close: 'M6 6l12 12M18 6L6 18',
    edit: 'M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4',
    trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
    home: 'M4 11l8-7 8 7M6 10v10h12V10',
    folder: 'M3 7h6l2 2h10v10H3z',
    share: 'M12 4v11M8 8l4-4 4 4M5 14v6h14v-6',
    check: 'M5 12l5 5 9-10',
    filter: 'M4 5h16l-6 8v6l-4-2v-4L4 5z',
    play: 'M8 5v14l11-7z',
    sidebar: 'M4 5h16v14H4zM9 5v14',
    chat: 'M4 5h16v11H9l-5 4V5z',
    chart: 'M5 20V10M12 20V4M19 20v-7',
    file: 'M6 3h8l4 4v14H6zM14 3v4h4',
};
/**
 * A built-in stroke icon (24px grid, `currentColor`).
 *
 * Usage: icons are decorative by default; put the meaning in adjacent text or an `aria-label` on the control.
 *
 * Don't: use emoji or another icon pack inside Agentic components.
 */
export function Icon({ name, size = 16, label }) {
    const filled = name === 'sparkle' || name === 'play' || name === 'stop';
    return (_jsx("svg", { className: "ag-icon", width: size, height: size, viewBox: "0 0 24 24", fill: filled ? 'currentColor' : 'none', stroke: filled ? 'none' : 'currentColor', strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": label ? undefined : true, role: label ? 'img' : undefined, "aria-label": label, focusable: "false", children: _jsx("path", { d: PATHS[name] }) }));
}
