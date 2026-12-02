import type { CSSProperties, ReactNode } from 'react';
export type InlineNoticeType = 'info' | 'success' | 'warning' | 'error';
export interface InlineNoticeProps {
    /** `info`, `success`, `warning` or `error`. Default `info`. */
    type?: InlineNoticeType;
    /** Bold first line. */
    title?: ReactNode;
    /** The message. */
    children: ReactNode;
    /** Show the notice. Default true. A hidden notice renders nothing. */
    show?: boolean;
    /** Adds a dismiss X, fired by that button. You own `show`. */
    onClose?: () => void;
    /**
     * Live-region role. Default: `alert` for `error` and `warning` (announced
     * immediately), `status` for `info` and `success` (announced politely).
     * Use `none` for a notice that is already on the page at load.
     */
    role?: 'alert' | 'status' | 'none';
    /** Overrides the default per-type icon. */
    icon?: ReactNode;
    closeLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * An in-page notice that can be announced and dismissed: Lyra's
 * Inline-Notification.
 *
 * It exists because `Alert` is static page content: no live-region role and
 * no dismiss. `InlineNotice` composes `Alert` (so the tints cannot drift) and
 * adds the two behaviours Lyra's version has: a role so a notice that appears
 * after an action is announced, and a labelled close button. The type is
 * always carried by an icon and text, never colour alone.
 *
 * Usage: show it next to the thing it is about (above a form for a save
 * error, in a card for a sync warning). Keep `show` in your state and flip
 * it in `onClose`. Let the default role stand: errors interrupt, the rest wait.
 *
 * Don't: don't use it for a message that should vanish by itself (use
 * `useToast`), and don't stack several; merge them. For static, always-on
 * guidance with no live behaviour, use `Alert`.
 */
export declare function InlineNotice(props: InlineNoticeProps): import("react").JSX.Element | null;
