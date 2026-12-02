import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { AiIconChevronDown, AiIconChevronRight, AiIconTool } from '../AiLabel/aiIcons.js';
import { Badge } from '../Badge/Badge.js';
import { PulseDot } from '../PulseDot/PulseDot.js';
const STATUS = {
    running: { label: 'Running', status: 'active' },
    success: { label: 'Done', status: 'shipped' },
    error: { label: 'Failed', status: 'dropped' },
};
function show(v) {
    if (v === undefined)
        return '';
    if (typeof v === 'string')
        return v;
    try {
        return JSON.stringify(v, null, 2);
    }
    catch {
        return String(v);
    }
}
function Row({ call, defaultOpen }) {
    const [open, setOpen] = useState(defaultOpen);
    const id = useId();
    const st = STATUS[call.status];
    const hasBody = call.input !== undefined || call.output !== undefined;
    return (_jsxs("li", { className: `lynn-ai-tool lynn-ai-tool-${call.status}`, children: [_jsxs("button", { type: "button", className: "lynn-ai-tool-head lynn-ai-toggle", "aria-expanded": hasBody ? open : undefined, "aria-controls": hasBody ? id : undefined, onClick: () => hasBody && setOpen((o) => !o), disabled: !hasBody, children: [hasBody ? open ? _jsx(AiIconChevronDown, { size: 14 }) : _jsx(AiIconChevronRight, { size: 14 }) : _jsx("span", { className: "lynn-ai-tool-gap" }), _jsx("span", { className: "lynn-ai-tool-icon", "aria-hidden": "true", children: _jsx(AiIconTool, { size: 14 }) }), _jsx("code", { className: "lynn-ai-tool-name", children: call.name }), call.durationMs !== undefined ? (_jsx("span", { className: "lynn-ai-tool-time", children: call.durationMs < 1000 ? `${call.durationMs} ms` : `${(call.durationMs / 1000).toFixed(1)} s` })) : null, _jsxs("span", { className: "lynn-ai-tool-state", children: [call.status === 'running' ? _jsx(PulseDot, { tone: "blue", size: 8 }) : null, _jsx(Badge, { status: st.status, children: st.label })] })] }), hasBody ? (_jsxs("div", { id: id, className: "lynn-ai-tool-body", hidden: !open, children: [call.input !== undefined ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "lynn-ai-tool-cap", children: "Input" }), _jsx("pre", { className: "lynn-ai-mono", children: show(call.input) })] })) : null, call.output !== undefined ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "lynn-ai-tool-cap", children: call.status === 'error' ? 'Error' : 'Result' }), _jsx("pre", { className: "lynn-ai-mono", children: show(call.output) })] })) : null] })) : null] }));
}
/**
 * `lynn/ai/tool-call-trace`
 *
 * Which tools the agent called, with their inputs, results and timing, one
 * expandable row per call. Lynn-designed, not yet validated against product
 * designs: Agentic's `Timeline` shows plain-language steps, not calls.
 *
 * Each row is a disclosure button (`aria-expanded`). The status is a word in
 * a `Badge` ("Running", "Done", "Failed"), with a `PulseDot` on a running
 * call, so it is never color alone. The list is a polite live region so new
 * calls are announced.
 *
 * Usage: show it under an assistant message while or after the agent works,
 * collapsed by default except failures (`defaultOpenIds`). Pass the real
 * input and output.
 *
 * Don't: show it to people who only want the answer as the main content (put
 * it behind `ReasoningSection`), summarize or invent inputs, or hide a failed
 * call.
 */
export function ToolCallTrace(props) {
    const { calls, defaultOpenIds = [], title = 'Tool calls', className, style } = props;
    const classes = ['lynn-ai-trace', 'lynn-ai-panel', className].filter(Boolean).join(' ');
    return (_jsxs("section", { className: classes, style: style, "aria-label": title, children: [_jsxs("h4", { className: "lynn-ai-trace-title", children: [title, " ", _jsx("span", { className: "lynn-ai-trace-count", children: calls.length })] }), _jsx("ol", { className: "lynn-ai-trace-list", "aria-live": "polite", "aria-relevant": "additions text", children: calls.map((c) => (_jsx(Row, { call: c, defaultOpen: defaultOpenIds.includes(c.id) }, c.id))) })] }));
}
