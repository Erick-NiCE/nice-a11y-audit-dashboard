import type { CSSProperties } from 'react';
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
export declare function ToolCallTrace(props: ToolCallTraceProps): import("react").JSX.Element;
