import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge } from '../Badge/Badge.js';
import { Button } from '../Button/Button.js';
import { Reveal } from '../Reveal/Reveal.js';
const CATEGORY = {
    signal: { label: 'Signal', tone: 'blue' },
    automate: { label: 'Automate', tone: 'lynn' },
    improve: { label: 'Improve', tone: 'emerald' },
    knowledge: { label: 'Knowledge', tone: 'teal' },
};
/**
 * `lynn/ai/attention-item`
 *
 * One row of the attention feed: a category badge, one sentence and one
 * action. The category is a word in a `Badge`, so color is never the only
 * cue.
 *
 * Usage: inside `AttentionFeed`. Keep the sentence to a single finding. Set
 * `reveal` on rows that arrive after the page has loaded.
 *
 * Don't: add a second action to one row, or invent categories beyond the
 * four. The feed's filters count on exactly these.
 */
export function AttentionItem(props) {
    const { category, children, actionLabel, onAction, reveal = false, index, className, style } = props;
    const cat = CATEGORY[category];
    const classes = ['lynn-ai-attn', className].filter(Boolean).join(' ');
    const row = (_jsxs("div", { className: "lynn-ai-attn-row", children: [_jsx("span", { className: "lynn-ai-attn-tag", children: _jsx(Badge, { tone: cat.tone, bordered: true, children: cat.label }) }), _jsx("span", { className: "lynn-ai-attn-text", children: children }), _jsx(Button, { variant: "ghost", onClick: onAction, className: "lynn-ai-attn-action", children: actionLabel })] }));
    return (_jsx("li", { className: classes, style: style, "data-category": category, children: reveal ? _jsx(Reveal, { index: index, children: row }) : row }));
}
