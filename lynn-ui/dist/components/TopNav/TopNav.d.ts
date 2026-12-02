import type { CSSProperties, ReactNode } from 'react';
export interface TopNavApp {
    id: string;
    label: string;
    /** Link target. Omit to render a button and use `onAppChange`. */
    href?: string;
    /** Short description under the label. */
    description?: string;
}
export interface TopNavProps {
    /** Product name beside the mark. */
    productName: string;
    /** Replaces the default mark. */
    logo?: ReactNode;
    /** Apps listed in the app switcher. Omit to hide the switcher. */
    apps?: TopNavApp[];
    /** Id of the current app (marked with a check). */
    currentApp?: string;
    onAppChange?: (id: string) => void;
    /** Slot for a version or release switcher, for example a `Dropdown` or a `Badge`. */
    versionSlot?: ReactNode;
    /** Slot at the start of the right cluster, for example a search field. */
    children?: ReactNode;
    /** Show the help button and handle it. Omit to hide. */
    onHelpClick?: () => void;
    /** Unread count on the bell. 0 hides the badge. */
    notificationCount?: number;
    /** Show the bell and handle it. Omit to hide. */
    onNotificationsClick?: () => void;
    /** Slot for the user menu (an avatar-trigger `Menu` or `Dropdown`). Replaces the default avatar button. */
    userSlot?: ReactNode;
    /** Initials for the default user button. */
    initials?: string;
    /** Full name for the default user button's accessible name. */
    userName?: string;
    onUserClick?: () => void;
    className?: string;
    style?: CSSProperties;
}
/**
 * The application header: menu button (in a shell on narrow screens), product
 * mark and name, app switcher, version slot, and the right-hand cluster of
 * help, notifications with a count, and the user menu slot.
 *
 * Lynn-designed from the Agentic `TopNav`, not yet validated against product
 * designs. Every icon-only control has an accessible name; the notification
 * count is part of the bell's name ("Notifications, 3 unread").
 *
 * Usage: place it as `AppShell`'s `topNav`. Pass `apps` for the switcher and
 * put the version control in `versionSlot`. Hand the user menu to `userSlot`
 * (a `Dropdown` or your own menu), or use `initials` with `onUserClick`.
 *
 * Don't: don't put page-level actions here (they belong in the page header),
 * and don't render a second `TopNav` on a page. Without an `AppShell` the menu
 * button never appears.
 */
export declare function TopNav(props: TopNavProps): import("react").JSX.Element;
