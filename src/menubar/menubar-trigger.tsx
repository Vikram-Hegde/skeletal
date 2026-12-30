import type { MenuTriggerProps as BaseMenuTriggerProps } from "@base-ui/react/menu";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ButtonProps } from "@skeletal/button/button";
import { Button } from "@skeletal/button/button";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./menubar.module.css";

/**
 * A button in the menubar that opens its menu. Renders a `<button>` element.
 *
 * Composed from the `Button` component via Base UI's `render` prop, so it
 * accepts all `Button` props (`variant`, `size`, `fullWidth`, `disabled`,
 * `onClick`, ...) plus the menu-trigger props from Base UI (`payload`,
 * `handle`, `id`). Defaults to the `ghost` variant at `size="sm"` so the bar
 * reads as a row of text commands; the open trigger picks up an accent fill.
 *
 * Must be placed inside a `<Menubar.Menu>` root, which must itself be inside
 * `<Menubar.Root>`. The menu opens on click, Enter/Space, ArrowDown, or
 * ArrowUp, and hovering another trigger while one menu is open switches to it.
 *
 * @default variant = 'ghost'
 * @default size = 'sm'
 * @default fullWidth = false
 */
export interface MenubarTriggerProps<Payload = unknown>
  extends ButtonProps,
    Omit<BaseMenuTriggerProps<Payload>, "className" | "style" | "render" | "nativeButton"> {}

export function MenubarTrigger<Payload>({
  className,
  variant = "ghost",
  size = "sm",
  fullWidth = false,
  ...props
}: MenubarTriggerProps<Payload>) {
  return (
    <BaseMenu.Trigger
      render={
        <Button
          variant={variant}
          size={size}
          fullWidth={fullWidth}
          className={mergeClassName(styles.menubar__trigger, className)}
        />
      }
      {...props}
    />
  );
}
