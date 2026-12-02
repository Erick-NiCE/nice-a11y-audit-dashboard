import { useId, useRef, useState } from 'react';
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  RefObject,
} from 'react';
import {
  IconX,
  OverlayPortal,
  cx,
  useFocusScope,
  usePresence,
} from '../Overlay/overlayKit.js';

export type SidePanelSide = 'left' | 'right';
export type SidePanelSize = 'sm' | 'md' | 'lg';
export type SidePanelMode = 'overlay' | 'inline';
export type SidePanelCloseReason = 'close' | 'escape' | 'outside';

export interface SidePanelProps {
  /** Whether the panel is shown. Controlled. */
  open: boolean;
  /** Called by the X, and (overlay mode) by Escape and a scrim press. */
  onClose: (reason: SidePanelCloseReason) => void;
  /** Panel heading. Also the accessible name. */
  title: ReactNode;
  /** One line under the title. */
  description?: ReactNode;
  children?: ReactNode;
  /** Pinned bottom bar, usually the Save and Cancel buttons. */
  footer?: ReactNode;
  /** Which edge it slides from. Default `right`. */
  side?: SidePanelSide;
  /** `sm` 320px, `md` 420px (default), `lg` 600px. */
  size?: SidePanelSize;
  /**
   * `overlay` (default) is a modal drawer: scrim, focus trap, page inert,
   * scroll locked, Escape and scrim close it. `inline` is a non-modal
   * `complementary` region that takes its width from the layout, so the page
   * stays usable beside it; only the X closes it.
   */
  mode?: SidePanelMode;
  /** Escape closes (overlay mode). Default true. */
  closeOnEscape?: boolean;
  /** A scrim press closes (overlay mode). Default true. */
  closeOnOutsideClick?: boolean;
  /** Adds a drag and arrow-key handle on the inner edge. Default false. */
  resizable?: boolean;
  /** Initial width in px when `resizable`. Overrides `size`. */
  defaultWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  showClose?: boolean;
  closeLabel?: string;
  initialFocusRef?: RefObject<HTMLElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
  style?: CSSProperties;
}

const SIZE_PX: Record<SidePanelSize, number> = { sm: 320, md: 420, lg: 600 };

/**
 * A side panel (drawer).
 *
 * In `overlay` mode it behaves like a dialog that slides in from an edge:
 * portaled, themed, focus trapped and returned, Escape and scrim close it,
 * the page behind is `inert` and scroll is locked. In `inline` mode it stays
 * in the layout flow as a `complementary` region beside your content. It
 * slides in and out, and is instant under `prefers-reduced-motion`.
 *
 * `resizable` adds a separator on the inner edge: drag it, or focus it and
 * use Arrow keys (Shift for a bigger step), Home and End.
 *
 * Usage: use it for detail, edit and filter work that should keep the page
 * behind it in view (`inline`) or that is short-lived (`overlay`). Put the
 * Save and Cancel pair in `footer` so it stays visible while the body
 * scrolls. Keep `open` in your own state and flip it in `onClose`.
 *
 * Don't: don't use `overlay` mode for something people must keep editing
 * while they read the page (use `inline`), and don't stack a modal on top of
 * a panel for a routine confirmation; put the confirmation in the footer.
 * Don't use it for a one-question decision; that is `Modal`.
 */
export function SidePanel(props: SidePanelProps) {
  const { open, mode = 'overlay' } = props;
  const { mounted, shown } = usePresence(open, 240);
  if (!mounted) return null;
  return mode === 'overlay' ? (
    <OverlayDrawer {...props} shown={shown} />
  ) : (
    <PanelSurface {...props} shown={shown} inline />
  );
}

function OverlayDrawer(props: SidePanelProps & { shown: boolean }) {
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
      <PanelSurface {...props} shown={shown} inline={false} />
    </OverlayPortal>
  );
}

function PanelSurface(props: SidePanelProps & { shown: boolean; inline: boolean }) {
  const {
    open,
    onClose,
    title,
    description,
    children,
    footer,
    side = 'right',
    size = 'md',
    resizable = false,
    defaultWidth,
    minWidth = 280,
    maxWidth = 900,
    showClose = true,
    closeLabel = 'Close',
    initialFocusRef,
    returnFocusRef,
    className,
    style,
    shown,
    inline,
  } = props;

  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  const descId = useId();
  const [width, setWidth] = useState<number>(defaultWidth ?? SIZE_PX[size]);

  useFocusScope(open, ref, {
    initialFocus: initialFocusRef,
    returnFocus: returnFocusRef,
  });

  const clamp = (value: number) =>
    Math.max(minWidth, Math.min(maxWidth, Math.round(value)));
  const effectiveWidth = resizable || defaultWidth != null ? clamp(width) : SIZE_PX[size];

  const onHandleKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 48 : 16;
    // Growing means moving the handle away from the anchored edge.
    const grow = side === 'right' ? 'ArrowLeft' : 'ArrowRight';
    const shrink = side === 'right' ? 'ArrowRight' : 'ArrowLeft';
    if (event.key === grow) setWidth(clamp(effectiveWidth + step));
    else if (event.key === shrink) setWidth(clamp(effectiveWidth - step));
    else if (event.key === 'Home') setWidth(minWidth);
    else if (event.key === 'End') setWidth(maxWidth);
    else return;
    event.preventDefault();
  };

  const onHandleDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = effectiveWidth;
    const handle = event.currentTarget;
    handle.setPointerCapture(event.pointerId);
    const move = (e: PointerEvent) => {
      const delta = side === 'right' ? startX - e.clientX : e.clientX - startX;
      setWidth(clamp(startWidth + delta));
    };
    const up = () => {
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', up);
      handle.removeEventListener('pointercancel', up);
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', up);
    handle.addEventListener('pointercancel', up);
  };

  const classes = cx(
    'lynn-sidepanel',
    `lynn-sidepanel-${side}`,
    inline ? 'lynn-sidepanel-inline' : 'lynn-sidepanel-overlay',
    className,
  );

  return (
    <aside
      ref={ref}
      className={classes}
      style={{ ...style, ['--lynn-sidepanel-width' as string]: `${effectiveWidth}px` }}
      // A modal drawer is a dialog; an inline one is a landmark.
      role={inline ? 'complementary' : 'dialog'}
      aria-modal={inline ? undefined : 'true'}
      aria-labelledby={titleId}
      aria-describedby={description != null ? descId : undefined}
      tabIndex={-1}
      data-lynn-focus-root="true"
      data-state={shown ? 'open' : 'closed'}
    >
      {resizable ? (
        <div
          className="lynn-sidepanel-resize"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize panel"
          aria-valuenow={effectiveWidth}
          aria-valuemin={minWidth}
          aria-valuemax={maxWidth}
          tabIndex={0}
          onKeyDown={onHandleKey}
          onPointerDown={onHandleDown}
        />
      ) : null}
      <header className="lynn-sidepanel-header">
        <div className="lynn-sidepanel-heading">
          <h2 className="lynn-sidepanel-title" id={titleId}>
            {title}
          </h2>
          {description != null ? (
            <p className="lynn-sidepanel-description" id={descId}>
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
      <div className="lynn-sidepanel-body" data-lynn-focus-body="true">
        {children}
      </div>
      {footer != null ? <footer className="lynn-sidepanel-footer">{footer}</footer> : null}
    </aside>
  );
}
