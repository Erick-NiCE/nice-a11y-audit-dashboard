import { createElement } from 'react';
import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';
import { IconArrowLeft, cx } from '../Overlay/overlayKit.js';

export interface PageHeaderBack {
  /** Visible text, e.g. `Queues`. Names the destination, not the action. */
  label: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
}

export interface PageHeaderProps {
  /** The page title. */
  title: ReactNode;
  /** One or two sentences about the page. */
  description?: ReactNode;
  /** Back link above the title. Renders `<a>` with `href`, else a `<button>`. */
  back?: PageHeaderBack;
  /** Slot above the title, for a `Breadcrumb`. Replaces `back` visually if both are set. */
  breadcrumb?: ReactNode;
  /** Small elements beside the title: a `Badge`, an `AiLabel`. */
  meta?: ReactNode;
  /** Right-aligned page actions: one primary `Button`, then secondary. */
  actions?: ReactNode;
  /** A tab strip or filter row that sits under the title block. */
  children?: ReactNode;
  /** Heading level. Default 1. */
  headingLevel?: 1 | 2 | 3;
  /** Draw a hairline under the header. Default false. */
  divider?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * The top of a page: back link, title, status badges, description, actions.
 *
 * The title is a real heading (level 1 by default), the header is a plain
 * `<header>`, and on narrow screens the actions wrap under the title instead
 * of squeezing it. The back control names its destination in text rather than
 * relying on an arrow icon.
 *
 * Usage: one per page. Put the single most important action first in
 * `actions` as the primary `Button`. Use `back` for a detail page reached
 * from a list, or `breadcrumb` when the hierarchy is deeper than one level.
 * Pass tabs as `children` so they hang off the same block.
 *
 * Don't: don't use two `PageHeader`s on one page, don't put more than three
 * actions in `actions` (move the rest into a `Menu`), and don't put the
 * title in `description`. For a card or section title use `Panel`.
 */
export function PageHeader(props: PageHeaderProps) {
  const {
    title,
    description,
    back,
    breadcrumb,
    meta,
    actions,
    children,
    headingLevel = 1,
    divider = false,
    className,
    style,
  } = props;

  const backNode =
    back != null && breadcrumb == null ? (
      back.href != null ? (
        <a className="lynn-pageheader-back" href={back.href} onClick={back.onClick}>
          <IconArrowLeft size={14} />
          <span>{back.label}</span>
        </a>
      ) : (
        <button type="button" className="lynn-pageheader-back" onClick={back.onClick}>
          <IconArrowLeft size={14} />
          <span>{back.label}</span>
        </button>
      )
    ) : null;

  return (
    <header
      className={cx('lynn-pageheader', divider && 'lynn-pageheader-divider', className)}
      style={style}
    >
      {breadcrumb != null ? <div className="lynn-pageheader-crumb">{breadcrumb}</div> : null}
      {backNode}
      <div className="lynn-pageheader-row">
        <div className="lynn-pageheader-main">
          <div className="lynn-pageheader-titlerow">
            {createElement(`h${headingLevel}`, { className: 'lynn-pageheader-title' }, title)}
            {meta != null ? <div className="lynn-pageheader-meta">{meta}</div> : null}
          </div>
          {description != null ? (
            <p className="lynn-pageheader-description">{description}</p>
          ) : null}
        </div>
        {actions != null ? <div className="lynn-pageheader-actions">{actions}</div> : null}
      </div>
      {children != null ? <div className="lynn-pageheader-extra">{children}</div> : null}
    </header>
  );
}
