import { useEffect, useId, useRef } from 'react';
import type { CSSProperties, MouseEvent, ReactNode, RefObject } from 'react';
import type { Placement } from '../Overlay/overlayKit.js';
import {
  IconX,
  OverlayPortal,
  cx,
  useControllable,
  useFloating,
  useFocusScope,
  usePresence,
  useTriggerAria,
} from '../Overlay/overlayKit.js';

export type PopoverTrigger = 'click' | 'hover';
export type { Placement as PopoverPlacement } from '../Overlay/overlayKit.js';

export interface PopoverProps {
  /** The control that opens it. A real `Button` or DOM element. */
  children: ReactNode;
  /** The popover body. May contain interactive content in `click` mode. */
  content: ReactNode;
  /** Optional heading. Becomes the accessible name. */
  title?: ReactNode;
  /** Accessible name when there is no `title`. */
  ariaLabel?: string;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * `click` (default) toggles on press, moves focus in, and is a non-modal
   * dialog. `hover` opens on hover and keyboard focus after a short delay and
   * stays open while the pointer is over it (WCAG 1.4.13); Escape dismisses.
   * Hover content must not be the only way to reach something on touch.
   */
  trigger?: PopoverTrigger;
  /**
   * Preferred side and alignment, `bottom` (default), `top-start`,
   * `right-end`, and so on. It flips when there is no room and shifts to
   * stay in the viewport.
   */
  placement?: Placement;
  /** Show the pointer arrow. Default true. */
  arrow?: boolean;
  /** Gap between trigger and popover in px. Default 10. */
  offset?: number;
  /** Max width in px. Default 320. */
  maxWidth?: number;
  /** Show an X when there is a title (click mode). Default true. */
  showClose?: boolean;
  closeLabel?: string;
  /** Delay before a hover popover opens, in ms. Default 150. */
  hoverDelay?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * A popover: a small floating panel attached to a trigger.
 *
 * Portaled to <body> with the active theme, positioned against the trigger
 * with its own collision handling (flip, shift, height cap) and re-positioned
 * on scroll and resize. In `click` mode focus moves into it and returns to
 * the trigger on close; Escape, a press outside and Tab all close it. The
 * trigger gets `aria-haspopup`, `aria-expanded` and `aria-controls`.
 *
 * Usage: use it for a few lines of help, a small form or a picker that
 * belongs to one control. Pass a real `Button` as the child. Give it a
 * `title` when the content is more than a sentence. Use `trigger="hover"`
 * only for supplementary, non-essential detail.
 *
 * Don't: don't put a long form or anything people need to keep open while
 * they work elsewhere in it (use `SidePanel` or `Modal`); don't use it for a
 * plain label, that is `Tooltip`; don't open it from hover alone when the
 * content is required, touch and keyboard users need `click`.
 */
export function Popover(props: PopoverProps) {
  const {
    children,
    content,
    title,
    ariaLabel,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    trigger = 'click',
    placement = 'bottom',
    arrow = true,
    offset = 10,
    maxWidth = 320,
    showClose = true,
    closeLabel = 'Close',
    hoverDelay = 150,
    className,
    style,
  } = props;

  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const returnRef = useRef<HTMLElement | null>(null);
  const id = useId();
  const timer = useRef(0);
  const { mounted, shown } = usePresence(open, 140);

  useTriggerAria(wrapRef, { open, popup: 'dialog', controls: id });

  useEffect(() => {
    returnRef.current =
      wrapRef.current?.querySelector<HTMLElement>('button, a[href], [tabindex]') ?? null;
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const schedule = (next: boolean, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), delay);
  };

  const wrapHandlers =
    trigger === 'click'
      ? {
          onClick: (event: MouseEvent<HTMLSpanElement>) => {
            // Presses on the wrapper's own padding are not the trigger's.
            if (event.target === event.currentTarget) return;
            setOpen(!open);
          },
        }
      : {
          onMouseEnter: () => schedule(true, hoverDelay),
          onMouseLeave: () => schedule(false, 120),
          onFocus: () => schedule(true, 0),
          onBlur: () => schedule(false, 120),
        };

  return (
    <>
      <span ref={wrapRef} className="lynn-popover-anchor" {...wrapHandlers}>
        {children}
      </span>
      {mounted ? (
        <PopoverLayer
          id={id}
          open={open}
          shown={shown}
          wrapRef={wrapRef}
          returnRef={returnRef}
          title={title}
          ariaLabel={ariaLabel}
          trigger={trigger}
          placement={placement}
          arrow={arrow}
          offset={offset}
          maxWidth={maxWidth}
          showClose={showClose}
          closeLabel={closeLabel}
          className={className}
          style={style}
          onDismiss={() => setOpen(false)}
          onHoverEnter={() => schedule(true, 0)}
          onHoverLeave={() => schedule(false, 120)}
        >
          {content}
        </PopoverLayer>
      ) : null}
    </>
  );
}

interface LayerProps {
  id: string;
  open: boolean;
  shown: boolean;
  wrapRef: RefObject<HTMLSpanElement | null>;
  returnRef: RefObject<HTMLElement | null>;
  title?: ReactNode;
  ariaLabel?: string;
  trigger: PopoverTrigger;
  placement: Placement;
  arrow: boolean;
  offset: number;
  maxWidth: number;
  showClose: boolean;
  closeLabel: string;
  className?: string;
  style?: CSSProperties;
  onDismiss: () => void;
  onHoverEnter: () => void;
  onHoverLeave: () => void;
  children: ReactNode;
}

function PopoverLayer(props: LayerProps) {
  const { open, wrapRef, onDismiss } = props;
  return (
    <OverlayPortal
      active={open}
      layer={{
        kind: 'anchored',
        escape: open,
        outside: open,
        trigger: () => wrapRef.current,
        dismiss: () => onDismiss(),
      }}
    >
      <PopoverSurface {...props} />
    </OverlayPortal>
  );
}

function PopoverSurface(props: LayerProps) {
  const {
    id,
    open,
    shown,
    wrapRef,
    returnRef,
    title,
    ariaLabel,
    trigger,
    placement,
    arrow,
    offset,
    maxWidth,
    showClose,
    closeLabel,
    className,
    style,
    onDismiss,
    onHoverEnter,
    onHoverLeave,
    children,
  } = props;

  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const { position, style: floatStyle } = useFloating({
    open: true,
    anchor: () => wrapRef.current,
    floatingRef: ref,
    placement,
    offset,
  });

  useFocusScope(open, ref, {
    returnFocus: returnRef,
    skipInitialFocus: trigger === 'hover',
    ready: position != null,
  });

  const hover = trigger === 'hover';

  return (
    <div
      ref={ref}
      id={id}
      className={cx('lynn-popover', className)}
      style={{ ...floatStyle, maxWidth, ...style }}
      role={hover ? 'group' : 'dialog'}
      aria-label={title == null ? ariaLabel : undefined}
      aria-labelledby={title != null ? titleId : undefined}
      tabIndex={-1}
      data-side={position?.side ?? 'bottom'}
      data-state={shown && position ? 'open' : 'closed'}
      onMouseEnter={hover ? onHoverEnter : undefined}
      onMouseLeave={hover ? onHoverLeave : undefined}
    >
      {arrow ? <span className="lynn-popover-arrow" aria-hidden="true" /> : null}
      {title != null ? (
        <div className="lynn-popover-header">
          <h2 className="lynn-popover-title" id={titleId}>
            {title}
          </h2>
          {showClose && !hover ? (
            <button
              type="button"
              className="lynn-overlay-close lynn-popover-close"
              aria-label={closeLabel}
              onClick={onDismiss}
            >
              <IconX size={14} />
            </button>
          ) : null}
        </div>
      ) : null}
      <div className="lynn-popover-body">{children}</div>
    </div>
  );
}
