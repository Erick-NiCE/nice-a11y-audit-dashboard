import { useId, useRef } from 'react';
import type { CSSProperties, ReactNode, RefObject } from 'react';
import { Button } from '../Button/Button.js';
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconInfoCircle,
  IconX,
  OverlayPortal,
  cx,
  useFocusScope,
  usePresence,
} from '../Overlay/overlayKit.js';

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

const TONE_ICON = {
  info: IconInfoCircle,
  warning: IconAlertTriangle,
  danger: IconAlertCircle,
} as const;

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
export function Modal(props: ModalProps) {
  const { open } = props;
  const { mounted, shown } = usePresence(open);
  if (!mounted) return null;
  return <ModalPortal {...props} shown={shown} />;
}

function ModalPortal(props: ModalProps & { shown: boolean }) {
  const {
    open,
    onClose,
    closeOnEscape = true,
    closeOnOutsideClick = true,
    shown,
  } = props;
  const scrimRef = useRef<HTMLDivElement>(null);

  return (
    <OverlayPortal
      lockPageScroll
      active={open}
      layer={{
        kind: 'modal',
        escape: open && closeOnEscape,
        outside: false,
        dismiss: (reason) => {
          if (open && reason === 'escape') onClose('escape');
        },
        onSelfPointerDown: (target) => {
          if (open && closeOnOutsideClick && target === scrimRef.current) {
            onClose('outside');
            return true;
          }
          return false;
        },
      }}
    >
      <div
        className="lynn-overlay-scrim"
        data-state={shown ? 'open' : 'closed'}
        ref={scrimRef}
      />
      <ModalSurface {...props} shown={shown} scrimRef={scrimRef} />
    </OverlayPortal>
  );
}

function ModalSurface(
  props: ModalProps & { shown: boolean; scrimRef: RefObject<HTMLDivElement | null> },
) {
  const {
    open,
    onClose,
    title,
    description,
    children,
    size = 'md',
    tone = 'default',
    showToneIcon = true,
    footer,
    confirmLabel,
    cancelLabel = 'Cancel',
    onConfirm,
    confirmDisabled,
    confirmLoading,
    showClose = true,
    role,
    initialFocusRef,
    returnFocusRef,
    closeLabel = 'Close',
    className,
    style,
    shown,
  } = props;

  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLSpanElement>(null);
  const titleId = useId();
  const descId = useId();
  const destructive = tone === 'danger' || tone === 'warning';
  const resolvedRole = role ?? (destructive ? 'alertdialog' : 'dialog');

  useFocusScope(open, dialogRef, {
    initialFocus:
      initialFocusRef ??
      (destructive
        ? () => cancelRef.current?.querySelector<HTMLElement>('button') ?? null
        : undefined),
    returnFocus: returnFocusRef,
  });

  const ToneIcon = tone !== 'default' && showToneIcon ? TONE_ICON[tone] : null;
  const hasStandardFooter = footer == null && confirmLabel != null;

  return (
    // The scrim fills the host; this wrapper centers the dialog and lets the
    // scrim take presses that land beside it.
    <div className="lynn-modal-wrap" data-state={shown ? 'open' : 'closed'}>
      <div
        ref={dialogRef}
        className={cx(
          'lynn-modal',
          `lynn-modal-${size}`,
          `lynn-modal-tone-${tone}`,
          className,
        )}
        style={style}
        role={resolvedRole}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description != null ? descId : undefined}
        tabIndex={-1}
        data-lynn-focus-root="true"
        data-state={shown ? 'open' : 'closed'}
      >
        <header className="lynn-modal-header">
          {ToneIcon ? (
            <span className="lynn-modal-tone-icon" aria-hidden="true">
              <ToneIcon size={20} />
            </span>
          ) : null}
          <div className="lynn-modal-heading">
            <h2 className="lynn-modal-title" id={titleId}>
              {title}
            </h2>
            {description != null ? (
              <p className="lynn-modal-description" id={descId}>
                {description}
              </p>
            ) : null}
          </div>
          {showClose ? (
            <button
              type="button"
              className="lynn-overlay-close"
              aria-label={closeLabel}
              onClick={() => onClose('close')}
            >
              <IconX size={16} />
            </button>
          ) : null}
        </header>

        <div className="lynn-modal-body" data-lynn-focus-body="true">
          {children}
        </div>

        {footer != null ? (
          <footer className="lynn-modal-footer">{footer}</footer>
        ) : hasStandardFooter ? (
          <footer className="lynn-modal-footer">
            {cancelLabel !== '' ? (
              <span ref={cancelRef} className="lynn-modal-footer-slot">
                <Button
                  variant="secondary"
                  onClick={() => onClose('cancel')}
                  disabled={confirmLoading}
                  magnetic={false}
                >
                  {cancelLabel}
                </Button>
              </span>
            ) : null}
            <span
              className={cx(
                'lynn-modal-footer-slot',
                tone === 'danger' && 'lynn-modal-confirm-danger',
              )}
            >
              <Button
                variant="primary"
                onClick={onConfirm}
                disabled={confirmDisabled}
                loading={confirmLoading}
                magnetic={false}
              >
                {confirmLabel}
              </Button>
            </span>
          </footer>
        ) : null}
      </div>
    </div>
  );
}
