import type { CSSProperties, ReactNode } from 'react';
import { Breadcrumb } from '../Breadcrumb/Breadcrumb.js';
import type { Crumb } from '../Breadcrumb/Breadcrumb.js';

export interface BreadcrumbBarProps {
  /** The trail, root first. The last crumb is the current page. */
  items: Crumb[];
  /**
   * Right-hand slot for page-level actions. The Agentic "Ask" button goes
   * here: `<Button variant="secondary" icon={...}>Ask</Button>`.
   */
  actions?: ReactNode;
  /** Accessible name of the breadcrumb landmark. */
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * The bar under the header that holds the breadcrumb on the left and
 * page-level actions on the right.
 *
 * Lynn-designed from the Agentic `BreadcrumbBar`, not yet validated against
 * product designs. Actions wrap under the trail on narrow screens.
 *
 * Usage: place it as `AppShell`'s `breadcrumb`, and put the one or two page
 * actions (Ask, Share) in `actions`.
 *
 * Don't: don't use it as a page title or crowd it with more than two actions;
 * a `PageHeader` carries the title and primary actions.
 */
export function BreadcrumbBar(props: BreadcrumbBarProps) {
  const { items, actions, ariaLabel, className, style } = props;
  const classes = ['lynn-breadcrumb-bar', className].filter(Boolean).join(' ');
  return (
    <div className={classes} style={style}>
      <Breadcrumb items={items} ariaLabel={ariaLabel} />
      {actions ? <div className="lynn-breadcrumb-actions">{actions}</div> : null}
    </div>
  );
}
