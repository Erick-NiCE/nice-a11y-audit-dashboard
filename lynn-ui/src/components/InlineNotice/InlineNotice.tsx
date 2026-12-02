import type { CSSProperties, ReactNode } from 'react';
import { Alert } from '../Alert/Alert.js';
import type { AlertVariant } from '../Alert/Alert.js';
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
  IconX,
  cx,
} from '../Overlay/overlayKit.js';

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

const MAP: Record<InlineNoticeType, { variant: AlertVariant; Icon: typeof IconInfoCircle }> = {
  info: { variant: 'info', Icon: IconInfoCircle },
  success: { variant: 'success', Icon: IconCircleCheck },
  warning: { variant: 'warning', Icon: IconAlertTriangle },
  error: { variant: 'danger', Icon: IconAlertCircle },
};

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
export function InlineNotice(props: InlineNoticeProps) {
  const {
    type = 'info',
    title,
    children,
    show = true,
    onClose,
    role,
    icon,
    closeLabel = 'Dismiss',
    className,
    style,
  } = props;

  if (!show) return null;

  const { variant, Icon } = MAP[type];
  const resolved = role ?? (type === 'error' || type === 'warning' ? 'alert' : 'status');

  return (
    <div
      className={cx('lynn-notice', onClose && 'lynn-notice-closable', className)}
      style={style}
      role={resolved === 'none' ? undefined : resolved}
    >
      <Alert variant={variant} title={title} icon={icon ?? <Icon size={16} />}>
        {children}
      </Alert>
      {onClose ? (
        <button
          type="button"
          className="lynn-overlay-close lynn-notice-close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <IconX size={14} />
        </button>
      ) : null}
    </div>
  );
}
