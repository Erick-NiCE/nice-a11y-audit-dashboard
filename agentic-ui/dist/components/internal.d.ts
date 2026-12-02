import type { CSSProperties, ReactElement } from 'react';
/** Props every Agentic component accepts. */
export interface BaseProps {
    /** Extra class names appended after the component's own `ag-*` classes. Use for layout glue only, never to restyle. */
    className?: string;
    /** Inline style escape hatch for layout glue (margin, grid placement). Never use it for color, type or radius. */
    style?: CSSProperties;
}
/** Join class names, dropping falsy values. */
export declare function cx(...parts: Array<string | false | null | undefined>): string;
/** The audit contract: every real Agentic component's root carries this attribute. */
export declare const SRC: {
    readonly 'data-nds-source': "agentic";
};
/** Names of the built-in glyphs. */
export type IconName = 'sparkle' | 'send' | 'stop' | 'chevron-down' | 'chevron-right' | 'chevron-up' | 'copy' | 'retry' | 'thumb-up' | 'thumb-down' | 'refresh' | 'bell' | 'help' | 'apps' | 'search' | 'plus' | 'close' | 'edit' | 'trash' | 'home' | 'folder' | 'share' | 'check' | 'filter' | 'play' | 'sidebar' | 'chat' | 'chart' | 'file';
/** Props for {@link Icon}. */
export interface IconProps {
    /** Which built-in glyph to draw. */
    name: IconName;
    /** Pixel size of the square icon. Defaults to 16. */
    size?: number;
    /** Accessible name. Omit for a decorative icon (it is then `aria-hidden`); set it only when the icon is the sole content of a control and the control has no other label. */
    label?: string;
}
/**
 * A built-in stroke icon (24px grid, `currentColor`).
 *
 * Usage: icons are decorative by default; put the meaning in adjacent text or an `aria-label` on the control.
 *
 * Don't: use emoji or another icon pack inside Agentic components.
 */
export declare function Icon({ name, size, label }: IconProps): ReactElement;
