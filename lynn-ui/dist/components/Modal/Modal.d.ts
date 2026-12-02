import type { CSSProperties, ReactNode, RefObject } from 'react';
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ModalTone = 'default' | 'info' | 'warning' | 'danger';
export type ModalCloseReason = 'close' | 'cancel' | 'escape' | 'outside';
export interface ModalProps {
    /** Whether the dialog is shown. Controlled: Modal never closes itself. */
    open: boolean;
    /**
     * Called for every dismissal: the X button, the Cancel button, Escape and a
     * press on the scrim. Set `open` to false in response, or ignore the
     * reason you want to block (an unsaved form can refuse `escape`/`outside`).
     */
    onClose: (reason: ModalCloseReason) => void;
    /** Dialog heading. Also the accessible name. */
    title: ReactNode;
    /** One line under the title. Wired to `aria-describedby`. */
    description?: ReactNode;
    /** Body content. Scrolls on its own when taller than the viewport. */
    children?: ReactNode;
    /**
     * `sm` 400px, `md` 560px (default), `lg` 720px, `xl` 960px, `full` fills
     * the viewport minus a margin.
     */
    size?: ModalSize;
    /**
     * Tints the header icon and the confirm button's intent. `danger` and
     * `warning` also switch the role to `alertdialog` and focus Cancel first.
     */
    tone?: ModalTone;
    /** Show the header icon for a non-default `tone`. Default true. */
    showToneIcon?: boolean;
    /** Replaces the whole footer. Takes over from the confirm props below. */
    footer?: ReactNode;
    /** Confirm button label. Setting it renders the standard footer. */
    confirmLabel?: string;
    /** Cancel button label. Default `Cancel`. Empty string hides it. */
    cancelLabel?: string;
    /** Fired by the confirm button. Closing is up to the caller. */
    onConfirm?: () => void;
    confirmDisabled?: boolean;
    /** Spinner on the confirm button; both footer buttons are inert. */
    confirmLoading?: boolean;
    /** Show the X in the header. Default true. */
    showClose?: boolean;
    /** Escape closes. Default true. */
    closeOnEscape?: boolean;
    /** A press on the scrim closes. Default true. */
    closeOnOutsideClick?: boolean;
    /** Overrides the computed role. */
    role?: 'dialog' | 'alertdialog';
    /** Element to focus on open. Default: first field, then first control. */
    initialFocusRef?: RefObject<HTMLElement | null>;
    /** Fallback for focus return when the opener no longer exists. */
    returnFocusRef?: RefObject<HTMLElement | null>;
    /** Accessible name for the X button. Default `Close`. */
    closeLabel?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A modal dialog.
 *
 * Portaled to <body> and stamped with the active Lynn theme. On open, focus
 * moves into the dialog (first form field, or Cancel for a destructive
 * `tone`) and Tab is trapped there; the rest of the page is `inert` and
 * scroll is locked. Escape and a scrim press call `onClose`. On close, focus
 * returns to whatever opened it. Stacks: a dialog opened from a dialog sits on
 * top, and Escape closes only the top one. Enter and exit are a short fade and
 * rise, and are instant under `prefers-reduced-motion`.
 *
 * Usage: keep `open` in your own state and flip it in `onClose`. For a yes or
 * no decision set `confirmLabel` and `onConfirm` (the standard footer), and
 * `tone="danger"` when the action destroys something. Put the first field in
 * the body, not a button, so it takes initial focus. For unsaved changes,
 * ignore `escape` and `outside` in `onClose` and ask first.
 *
 * Don't: don't use a modal for content people need to compare with the page
 * behind it (use `SidePanel`), or for a status message (use `InlineNotice` or
 * `useToast`). Don't nest more than two deep. Don't put a second primary
 * action in `footer`; one dialog, one decision.
 */
export declare function Modal(props: ModalProps): import("react").JSX.Element | null;
