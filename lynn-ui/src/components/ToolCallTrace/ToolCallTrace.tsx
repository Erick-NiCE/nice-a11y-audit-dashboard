import { useId, useState } from 'react';
import type { CSSProperties } from 'react';
import { AiIconChevronDown, AiIconChevronRight, AiIconTool } from '../AiLabel/aiIcons.js';
import { Badge } from '../Badge/Badge.js';
import { PulseDot } from '../PulseDot/PulseDot.js';

export type ToolCallStatus = 'running' | 'success' | 'error';

export interface ToolCall {
  /** Stable id. */
  id: string;
  /** The tool's name, shown in monospace ("search_conversations"). */
  name: string;
  status: ToolCallStatus;
  /** What the agent passed in. An object is pretty-printed as JSON. */
  input?: unknown;
  /** What came back, or the error text. Omit while running. */
  output?: unknown;
  /** How long it took, in ms. */
  durationMs?: number;
}

export interface ToolCallTraceProps {
  /** The calls, in the order the agent made them. */
  calls: ToolCall[];
  /** Ids of calls that start expanded. Seeded once. */
  defaultOpenIds?: string[];
  /** Heading. Defaults to "Tool calls". */
  title?: string;
  className?: string;
  style?: CSSProperties;
}

const STATUS = {
  running: { label: 'Running', status: 'active' },
  success: { label: 'Done', status: 'shipped' },
  error: { label: 'Failed', status: 'dropped' },
} as const;

function show(v: unknown): string {
  if (v === undefined) return '';
  if (typeof v === 'string') return v;
  try {
    return JSON.stringify(v, null, 2);
  } catch {
    return String(v);
  }
}

function Row({ call, defaultOpen }: { call: ToolCall; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const st = STATUS[call.status];
  const hasBody = call.input !== undefined || call.output !== undefined;
  return (
    <li className={`lynn-ai-tool lynn-ai-tool-${call.status}`}>
      <button
        type="button"
        className="lynn-ai-tool-head lynn-ai-toggle"
        aria-expanded={hasBody ? open : undefined}
        aria-controls={hasBody ? id : undefined}
        onClick={() => hasBody && setOpen((o) => !o)}
        disabled={!hasBody}
      >
        {hasBody ? open ? <AiIconChevronDown size={14} /> : <AiIconChevronRight size={14} /> : <span className="lynn-ai-tool-gap" />}
        <span className="lynn-ai-tool-icon" aria-hidden="true">
          <AiIconTool size={14} />
        </span>
        <code className="lynn-ai-tool-name">{call.name}</code>
        {call.durationMs !== undefined ? (
          <span className="lynn-ai-tool-time">{call.durationMs < 1000 ? `${call.durationMs} ms` : `${(call.durationMs / 1000).toFixed(1)} s`}</span>
        ) : null}
        <span className="lynn-ai-tool-state">
          {call.status === 'running' ? <PulseDot tone="blue" size={8} /> : null}
          <Badge status={st.status}>{st.label}</Badge>
        </span>
      </button>
      {hasBody ? (
        <div id={id} className="lynn-ai-tool-body" hidden={!open}>
          {call.input !== undefined ? (
            <>
              <span className="lynn-ai-tool-cap">Input</span>
              <pre className="lynn-ai-mono">{show(call.input)}</pre>
            </>
          ) : null}
          {call.output !== undefined ? (
            <>
              <span className="lynn-ai-tool-cap">{call.status === 'error' ? 'Error' : 'Result'}</span>
              <pre className="lynn-ai-mono">{show(call.output)}</pre>
            </>
          ) : null}
        </div>
      ) : null}
    </li>
  );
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
export function ToolCallTrace(props: ToolCallTraceProps) {
  const { calls, defaultOpenIds = [], title = 'Tool calls', className, style } = props;
  const classes = ['lynn-ai-trace', 'lynn-ai-panel', className].filter(Boolean).join(' ');
  return (
    <section className={classes} style={style} aria-label={title}>
      <h4 className="lynn-ai-trace-title">
        {title} <span className="lynn-ai-trace-count">{calls.length}</span>
      </h4>
      <ol className="lynn-ai-trace-list" aria-live="polite" aria-relevant="additions text">
        {calls.map((c) => (
          <Row key={c.id} call={c} defaultOpen={defaultOpenIds.includes(c.id)} />
        ))}
      </ol>
    </section>
  );
}
