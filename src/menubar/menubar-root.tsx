import type { MenubarProps as BaseMenubarProps } from "@base-ui/react/menubar";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./menubar.module.css";

/**
 * The container for a horizontal (or vertical) bar of menus. Renders a
 * `<div role="menubar">` element.
 *
 * Wrap one or more `<Menubar.Menu>` roots inside it — each owns a trigger and
 * its own popup. Base UI coordinates roving focus, arrow-key navigation
 * across triggers, and switching between open menus as the pointer moves.
 *
 * All Base UI menubar props are supported: `orientation`, `disabled`,
 * `modal`, `loopFocus`, `className`, `style`, and `render`.
 *
 * Set `orientation="vertical"` for a side menu bar; triggers then stack and
 * the arrow keys navigate up/down instead of left/right. Set `disabled` to
 * disable the whole bar at once.
 *
 * @default orientation = 'horizontal'
 * @default disabled = false
 * @default modal = true
 * @default loopFocus = true
 */
export interface MenubarProps extends BaseMenubarProps {}

export function MenubarRoot({ className, ...props }: MenubarProps) {
  return <BaseMenubar className={mergeClassName(styles.menubar, className)} {...props} />;
}
