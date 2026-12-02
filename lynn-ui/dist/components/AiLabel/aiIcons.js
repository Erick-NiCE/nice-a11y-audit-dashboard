import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
function svg(p, children) {
    const size = p.size ?? 16;
    const props = {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: p.filled ? 'currentColor' : 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className: p.className,
        'aria-hidden': true,
        focusable: false,
    };
    return _jsx("svg", { ...props, children: children });
}
export const AiIconRefresh = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" }), _jsx("path", { d: "M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" })] }));
export const AiIconChevronRight = (p) => svg(p, _jsx("path", { d: "M9 6l6 6l-6 6" }));
export const AiIconChevronDown = (p) => svg(p, _jsx("path", { d: "M6 9l6 6l6 -6" }));
export const AiIconChevronUp = (p) => svg(p, _jsx("path", { d: "M6 15l6 -6l6 6" }));
export const AiIconSend = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M12 5l0 14" }), _jsx("path", { d: "M18 11l-6 -6" }), _jsx("path", { d: "M6 11l6 -6" })] }));
export const AiIconStop = (p) => svg({ ...p, filled: true }, _jsx("path", { d: "M5 5m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z" }));
export const AiIconCopy = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z" }), _jsx("path", { d: "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" })] }));
export const AiIconCheck = (p) => svg(p, _jsx("path", { d: "M5 12l5 5l10 -10" }));
export const AiIconThumbUp = (p) => svg(p, _jsx("path", { d: "M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" }));
export const AiIconThumbDown = (p) => svg(p, _jsx("path", { d: "M7 13v-8a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 0 0 4 0v-5h3a2 2 0 0 0 2 -2l-1 -5a2 3 0 0 0 -2 -2h-7a3 3 0 0 0 -3 3" }));
export const AiIconPlay = (p) => svg({ ...p, filled: true }, _jsx("path", { d: "M7 4v16l13 -8z" }));
export const AiIconX = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M18 6l-12 12" }), _jsx("path", { d: "M6 6l12 12" })] }));
export const AiIconAlert = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M12 9v4" }), _jsx("path", { d: "M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z" }), _jsx("path", { d: "M12 16h.01" })] }));
export const AiIconTool = (p) => svg(p, _jsx("path", { d: "M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5" }));
export const AiIconShield = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06" }), _jsx("path", { d: "M15 19l2 2l4 -4" })] }));
export const AiIconUndo = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M9 14l-4 -4l4 -4" }), _jsx("path", { d: "M5 10h11a4 4 0 1 1 0 8h-1" })] }));
export const AiIconRobot = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M6 4m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z" }), _jsx("path", { d: "M12 2v2" }), _jsx("path", { d: "M9 12v9" }), _jsx("path", { d: "M15 12v9" }), _jsx("path", { d: "M5 16l4 -2" }), _jsx("path", { d: "M15 14l4 2" }), _jsx("path", { d: "M9 18h6" }), _jsx("path", { d: "M10 8v.01" }), _jsx("path", { d: "M14 8v.01" })] }));
export const AiIconUser = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" }), _jsx("path", { d: "M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" })] }));
export const AiIconArrowRight = (p) => svg(p, _jsxs(_Fragment, { children: [_jsx("path", { d: "M5 12l14 0" }), _jsx("path", { d: "M13 18l6 -6" }), _jsx("path", { d: "M13 6l6 6" })] }));
export const AiIconMinus = (p) => svg(p, _jsx("path", { d: "M5 12l14 0" }));
