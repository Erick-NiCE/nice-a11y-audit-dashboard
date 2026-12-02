import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { GaugeRing } from '../GaugeRing/GaugeRing.js';
const WORD = {
    low: 'Low confidence',
    medium: 'Medium confidence',
    high: 'High confidence',
};
/**
 * `lynn/ai/confidence-meter`
 *
 * How sure the AI is, as a word plus a bar or ring. Lynn-designed, not yet
 * validated against product designs: `GaugeRing` is a bounded score, not a
 * confidence statement, so this adds the Low/Medium/High reading and the
 * "what it rests on" line.
 *
 * The level is written out ("High confidence") and the segments are filled by
 * count, so it never relies on color. The meter has `role="meter"` with a
 * text value.
 *
 * Usage: next to an answer or a recommendation, with `basis` saying what the
 * score rests on. Tune `mediumFrom` and `highFrom` to your model's calibration.
 *
 * Don't: show a precise percentage as if it were calibrated when it is not
 * (set `showValue={false}`), or let a high score replace a way to check the
 * sources.
 */
export function ConfidenceMeter(props) {
    const { value, variant = 'bar', mediumFrom = 0.5, highFrom = 0.8, showValue = true, basis, className, style, } = props;
    const v = Math.min(Math.max(value, 0), 1);
    const level = v >= highFrom ? 'high' : v >= mediumFrom ? 'medium' : 'low';
    const pct = Math.round(v * 100);
    const filled = level === 'high' ? 3 : level === 'medium' ? 2 : 1;
    const text = `${WORD[level]}${showValue ? `, ${pct}%` : ''}`;
    const classes = ['lynn-ai-conf', `lynn-ai-conf-${level}`, `lynn-ai-conf-${variant}`, className]
        .filter(Boolean)
        .join(' ');
    return (_jsxs("div", { className: classes, style: style, children: [variant === 'ring' ? (_jsx(GaugeRing, { value: pct, size: 56, thickness: 6, tone: level === 'high' ? 'emerald' : level === 'medium' ? 'blue' : 'coral', ariaLabel: WORD[level], format: () => `${pct}` })) : (_jsx("span", { className: "lynn-ai-conf-bar", role: "meter", "aria-label": "Confidence", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": pct, "aria-valuetext": text, children: [1, 2, 3].map((n) => (_jsx("span", { className: n <= filled ? 'lynn-ai-conf-seg is-on' : 'lynn-ai-conf-seg' }, n))) })), _jsxs("span", { className: "lynn-ai-conf-text", children: [_jsxs("strong", { className: "lynn-ai-conf-word", children: [WORD[level], showValue ? _jsxs("span", { className: "lynn-ai-conf-pct", children: [" ", pct, "%"] }) : null] }), basis ? _jsx("span", { className: "lynn-ai-conf-basis", children: basis }) : null] })] }));
}
