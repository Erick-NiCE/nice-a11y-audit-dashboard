import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AiIconPlay } from '../AiLabel/aiIcons.js';
/**
 * `lynn/ai/citation-chip`
 *
 * A small inline chip with an icon and a count that marks the evidence behind
 * a sentence.
 *
 * Usage: place it right after the claim it supports, and give it `onClick`
 * so it opens the underlying items. `noun` makes the accessible name read
 * "3 conversations" instead of "3 sources".
 *
 * Don't: use it for decoration, or leave `onClick` unset when evidence
 * exists. A citation that cannot be opened is just a number.
 */
export function CitationChip(props) {
    const { count, noun = 'sources', onClick, icon, className, style } = props;
    const classes = ['lynn-ai-cite', className].filter(Boolean).join(' ');
    return (_jsxs("button", { type: "button", className: classes, style: style, onClick: onClick, "aria-label": `${count} ${noun}`, children: [_jsx("span", { className: "lynn-ai-cite-icon", "aria-hidden": "true", children: icon ?? _jsx(AiIconPlay, { size: 9 }) }), _jsx("span", { "aria-hidden": "true", children: count })] }));
}
