import type { ReactElement, ReactNode } from 'react';
import { BaseProps } from './internal';
/** Props for {@link ShimmerText}. */
export interface ShimmerTextProps extends BaseProps {
    /** The text that shimmers, usually "Thinking" or a streaming status line. */
    children: ReactNode;
    /** Whether the shimmer runs. When false the text is plain, so one component covers both the streaming and the settled state. */
    active?: boolean;
}
/**
 * Text with a moving highlight that says "the agent is working on this".
 *
 * Usage: wrap a status label ("Thinking", "Reading 3 sources") while it is streaming; set `active={false}` when it finishes.
 *
 * Don't: use it for body copy or for anything that is not live. Under prefers-reduced-motion it renders as static text.
 */
export declare function ShimmerText({ children, active, className, style }: ShimmerTextProps): ReactElement;
/** Props for {@link PulseDot}. */
export interface PulseDotProps extends BaseProps {
    /** Color meaning of the dot. `live` is the AI blue, the others are Lyra status colors. */
    tone?: 'live' | 'success' | 'warning' | 'critical' | 'neutral';
    /** Text announced to assistive tech and shown to the right when `showLabel` is true, for example "Agent running". The dot alone is never the only signal. */
    label: string;
    /** Show the label text beside the dot instead of hiding it visually. */
    showLabel?: boolean;
    /** Pulse the dot. Turn off for a settled state. */
    pulse?: boolean;
}
/**
 * A small dot that pulses while an agent is live.
 *
 * Usage: pair with a text label; `label` is always required so color is never the only cue.
 *
 * Don't: use it as the only indicator of a state, and do not invent an agent presence model with it: presence is a labeled gap.
 */
export declare function PulseDot({ tone, label, showLabel, pulse, className, style }: PulseDotProps): ReactElement;
/** Props for {@link Skeleton}. */
export interface SkeletonProps extends BaseProps {
    /** Number of placeholder rows. Defaults to 3. */
    lines?: number;
    /** Height of each row, any CSS length. Defaults to 12px. */
    rowHeight?: string;
    /** Accessible name announced while loading. Defaults to "Loading". */
    label?: string;
}
/**
 * Loading placeholder rows that shimmer until real content arrives.
 *
 * Usage: show while an AI surface is computing; replace with the content, do not keep both.
 *
 * Don't: use it for streaming text (use `ShimmerText` and `StreamingText`). The last row is shorter on purpose.
 */
export declare function Skeleton({ lines, rowHeight, label, className, style }: SkeletonProps): ReactElement;
/** Props for {@link Reveal}. */
export interface RevealProps extends BaseProps {
    /** The content that fades and rises in when it mounts. */
    children: ReactNode;
    /** Position among siblings; each step adds a 60ms delay so a list staggers in. */
    index?: number;
}
/**
 * Fades and lifts new content in, for new feed items and freshly generated cards.
 *
 * Usage: wrap each new `AttentionItem` or card as it is added; pass `index` to stagger.
 *
 * Don't: wrap content that is already on screen, or everything on first paint. Disabled under prefers-reduced-motion.
 */
export declare function Reveal({ children, index, className, style }: RevealProps): ReactElement;
/** One step in a {@link Timeline}. */
export interface TimelineStepData {
    /** Stable key for the step. */
    id: string;
    /** Short step title, for example "Searched 3 knowledge sources". */
    title: string;
    /** Optional second line with detail or duration. */
    detail?: string;
    /** `done` shows a check, `active` pulses, `pending` is muted. */
    status: 'done' | 'active' | 'pending';
}
/** Props for {@link Timeline}. */
export interface TimelineProps extends BaseProps {
    /** The ordered steps. */
    steps: TimelineStepData[];
    /** `vertical` is a trace list; `horizontal` is the compact Stepper form. */
    orientation?: 'vertical' | 'horizontal';
    /** Accessible name for the list, for example "Agent steps". */
    label?: string;
}
/**
 * A step trace: what the agent did, is doing, and has left to do. Also exported as `Stepper` (horizontal).
 *
 * Usage: show plain-language steps in order; exactly one step should be `active` while running.
 *
 * Don't: use it as a tool-call trace or an agent plan with progress. Those need their own design and are labeled gaps.
 */
export declare function Timeline({ steps, orientation, label, className, style }: TimelineProps): ReactElement;
/** The horizontal form of {@link Timeline}. */
export declare function Stepper(props: Omit<TimelineProps, 'orientation'>): ReactElement;
/** Props for {@link GaugeRing}. */
export interface GaugeRingProps extends BaseProps {
    /** Current value. */
    value: number;
    /** Maximum value; defaults to 100. */
    max?: number;
    /** What the number measures, for example "QA score". Required because the ring alone says nothing. */
    label: string;
    /** Diameter in pixels. Defaults to 72. */
    size?: number;
    /** Color meaning of the arc; defaults to primary. */
    tone?: 'primary' | 'success' | 'warning' | 'critical';
}
/**
 * A radial score gauge with the value in the middle.
 *
 * Usage: for one bounded score (0 to max). The value is printed, so it never relies on arc length alone.
 *
 * Don't: use it for unbounded counts (use `KpiTile`) or show a confidence level with it: a confidence indicator is a labeled gap.
 */
export declare function GaugeRing({ value, max, label, size, tone, className, style }: GaugeRingProps): ReactElement;
