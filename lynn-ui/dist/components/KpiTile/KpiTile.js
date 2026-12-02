import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ShellIcon } from '../AppShell/shellIcons.js';
import { Sparkline } from '../Sparkline/Sparkline.js';
const STATUS_WORD = {
    neutral: '',
    success: 'On target',
    warning: 'At risk',
    critical: 'Off target',
};
function inferDirection(delta) {
    if (!delta)
        return 'flat';
    const t = delta.trim();
    if (t.startsWith('-') || t.startsWith('−'))
        return 'down';
    if (t.startsWith('+'))
        return 'up';
    return 'flat';
}
/**
 * A KPI tile: label, big value, delta, scope, period and an optional status
 * tint and trend line. Also covers Lyra's Stat.
 *
 * Lynn-designed additions
 * (sparkline, warning status, loading) are not yet validated against product
 * designs. The delta carries an arrow and a spoken sentiment, and the tint
 * comes with a status chip, so meaning never rides on color alone.
 *
 * Usage: always give a `scope` and `period` so the number can be trusted, set
 * `sentiment` from the business meaning of the change (a drop in wait time is
 * `good`), and lay tiles out in a CSS grid of equal columns. Use `series` for a
 * trend and `loading` while the value is in flight.
 *
 * Don't: don't use the status tint alone to say good or bad, and don't put
 * more than one headline number in a tile. Don't pass a `value` you have not
 * formatted; the tile prints exactly what it is given.
 */
export function KpiTile(props) {
    const { label, value, delta, direction, sentiment = 'neutral', scope, period, status = 'neutral', statusLabel, series, tone = 'blue', icon, onEdit, onRemove, loading, className, style, } = props;
    const dir = direction ?? inferDirection(delta);
    const classes = ['lynn-kpi', `lynn-kpi-${status}`, className].filter(Boolean).join(' ');
    const meta = [scope, period].filter(Boolean).join(' · ');
    const statusText = statusLabel ?? STATUS_WORD[status];
    const sentimentWord = sentiment === 'good' ? 'improving' : sentiment === 'bad' ? 'worsening' : '';
    return (_jsxs("article", { className: classes, style: style, "aria-busy": loading || undefined, children: [_jsxs("header", { className: "lynn-kpi-head", children: [icon ? _jsx("span", { className: "lynn-kpi-icon", "aria-hidden": "true", children: icon }) : null, _jsx("h3", { className: "lynn-kpi-label", children: label }), onEdit || onRemove ? (_jsxs("span", { className: "lynn-kpi-tools", children: [onEdit ? (_jsx("button", { type: "button", className: "lynn-kpi-tool", "aria-label": `Edit ${label}`, onClick: onEdit, children: _jsx(ShellIcon.Dots, {}) })) : null, onRemove ? (_jsx("button", { type: "button", className: "lynn-kpi-tool", "aria-label": `Remove ${label}`, onClick: onRemove, children: _jsx(ShellIcon.Close, {}) })) : null] })) : null] }), loading ? (_jsx("div", { className: "lynn-kpi-skeleton", role: "status", children: _jsxs("span", { className: "lynn-kpi-sr", children: ["Loading ", label] }) })) : (_jsxs("div", { className: "lynn-kpi-main", children: [_jsx("p", { className: "lynn-kpi-value", children: value }), series && series.length > 1 ? (_jsx(Sparkline, { data: series, tone: tone, label: `${label} trend`, area: true })) : null] })), !loading && (delta || statusText) ? (_jsxs("div", { className: "lynn-kpi-foot", children: [delta ? (_jsxs("p", { className: `lynn-kpi-delta lynn-kpi-delta-${sentiment}`, children: [_jsx("span", { className: "lynn-kpi-arrow", "aria-hidden": "true", children: dir === 'up' ? _jsx(ShellIcon.ArrowUp, {}) : dir === 'down' ? _jsx(ShellIcon.ArrowDown, {}) : _jsx(ShellIcon.Minus, {}) }), delta, _jsx("span", { className: "lynn-kpi-sr", children: ` ${dir === 'up' ? 'increase' : dir === 'down' ? 'decrease' : 'no change'}${sentimentWord ? `, ${sentimentWord}` : ''}` })] })) : null, statusText ? (_jsxs("span", { className: "lynn-kpi-status", children: [status === 'success' ? _jsx(ShellIcon.Check, { size: 12 }) : status === 'neutral' ? null : _jsx(ShellIcon.Dot, { size: 12 }), statusText] })) : null] })) : null, meta ? _jsx("p", { className: "lynn-kpi-meta", children: meta }) : null] }));
}
