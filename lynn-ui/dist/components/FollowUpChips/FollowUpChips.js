import { jsx as _jsx } from "react/jsx-runtime";
import { SuggestionChip } from '../SuggestionChip/SuggestionChip.js';
/**
 * `lynn/ai/follow-up-chips`
 *
 * Follow-up questions offered after an answer, as a labeled group of
 * `SuggestionChip`s.
 *
 * Usage: two or three, phrased the way the person would ask them, shown once
 * the answer has finished streaming.
 *
 * Don't: offer more than four, or use them for actions that change data.
 */
export function FollowUpChips(props) {
    const { suggestions, onSelect, ariaLabel = 'Suggested follow-ups', className, style, } = props;
    const classes = ['lynn-ai-followups', className].filter(Boolean).join(' ');
    return (_jsx("div", { className: classes, style: style, role: "group", "aria-label": ariaLabel, children: suggestions.map((text) => (_jsx(SuggestionChip, { onClick: () => onSelect(text), children: text }, text))) }));
}
