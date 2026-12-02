import type { CSSProperties, ReactNode } from 'react';
export interface AiLabelProps {
    /** The label text. Defaults to "AI". */
    children?: ReactNode;
    /** Sweep the text with `ShimmerText` while the AI is working. Static when reduced motion is on. */
    shimmer?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * `lynn/ai/label`
 *
 * The sparkle plus tinted caps label that marks AI-generated content, drawn
 * on Lynn's accent gradient.
 *
 * Usage: put it before every AI-generated card, message and recommendation.
 * Pass `shimmer` while the content behind it is still being produced, and a
 * different `children` ("AI briefing", "Draft by AI") when the context needs
 * more than the two letters.
 *
 * Don't: use it on content a person wrote, and don't drop it to save space:
 * the label is the only thing that tells a reader the text is machine made.
 */
export declare function AiLabel(props: AiLabelProps): import("react").JSX.Element;
