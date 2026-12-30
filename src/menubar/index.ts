import { MenuArrow } from "@skeletal/menu/menu-arrow";
import { MenuBackdrop } from "@skeletal/menu/menu-backdrop";
import { MenuCheckboxItem } from "@skeletal/menu/menu-checkbox-item";
import { MenuCheckboxItemIndicator } from "@skeletal/menu/menu-checkbox-item-indicator";
import { MenuClear } from "@skeletal/menu/menu-clear";
import { MenuEmpty } from "@skeletal/menu/menu-empty";
import { MenuFilterProvider } from "@skeletal/menu/menu-filter-provider";
import { MenuGroup } from "@skeletal/menu/menu-group";
import { MenuGroupLabel } from "@skeletal/menu/menu-group-label";
import { MenuInput } from "@skeletal/menu/menu-input";
import { MenuItem } from "@skeletal/menu/menu-item";
import { MenuLinkItem } from "@skeletal/menu/menu-link-item";
import { MenuList } from "@skeletal/menu/menu-list";
import { MenuPopup } from "@skeletal/menu/menu-popup";
import { MenuPortal } from "@skeletal/menu/menu-portal";
import { MenuPositioner } from "@skeletal/menu/menu-positioner";
import { MenuRadioGroup } from "@skeletal/menu/menu-radio-group";
import { MenuRadioItem } from "@skeletal/menu/menu-radio-item";
import { MenuRadioItemIndicator } from "@skeletal/menu/menu-radio-item-indicator";
import { MenuRoot } from "@skeletal/menu/menu-root";
import { MenuSeparator } from "@skeletal/menu/menu-separator";
import { MenuSubmenuRoot } from "@skeletal/menu/menu-submenu-root";
import { MenuSubmenuTrigger } from "@skeletal/menu/menu-submenu-trigger";
import { MenuViewport } from "@skeletal/menu/menu-viewport";
import { MenubarRoot } from "./menubar-root";
import { MenubarTrigger } from "./menubar-trigger";

/**
 * Compound component for an application menu bar.
 *
 * Assemble the parts as properties of the object. Each top-level menu gets a
 * `Menubar.Menu` root holding its trigger and popup:
 *
 * ```tsx
 * import { Menubar } from '@vikram-hegde/skeletal'
 *
 * <Menubar.Root>
 *   <Menubar.Menu>
 *     <Menubar.Trigger>File</Menubar.Trigger>
 *     <Menubar.Portal>
 *       <Menubar.Positioner>
 *         <Menubar.Popup>
 *           <Menubar.Item>New</Menubar.Item>
 *           <Menubar.Item>Open</Menubar.Item>
 *           <Menubar.Separator />
 *           <Menubar.Item>Quit</Menubar.Item>
 *         </Menubar.Popup>
 *       </Menubar.Positioner>
 *     </Menubar.Portal>
 *   </Menubar.Menu>
 *   <Menubar.Menu>
 *     <Menubar.Trigger>Edit</Menubar.Trigger>
 *     …
 *   </Menubar.Menu>
 * </Menubar.Root>
 * ```
 *
 * `Menubar.Root` is Base UI's menubar container (roving focus across the
 * triggers, horizontal/vertical orientation). `Menubar.Menu` is Base UI's
 * menu root for one top-level menu — the menubar requires one per menu.
 *
 * Every other part is the same styled part as `Menu` (`Menubar.Trigger` is the
 * menubar-flavoured trigger, composed from `Button` with `variant="ghost"` and
 * `size="sm"` defaults). Their prop types keep the shared `Menu*Props` names
 * (`MenuPopupProps`, `MenuItemProps`, etc.), matching how `AlertDialog`
 * reuses `Dialog`'s parts.
 */
export const Menubar = {
  Root: MenubarRoot,
  Menu: MenuRoot,
  Trigger: MenubarTrigger,
  Portal: MenuPortal,
  Backdrop: MenuBackdrop,
  Positioner: MenuPositioner,
  Popup: MenuPopup,
  Item: MenuItem,
  LinkItem: MenuLinkItem,
  Separator: MenuSeparator,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  SubmenuRoot: MenuSubmenuRoot,
  SubmenuTrigger: MenuSubmenuTrigger,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  RadioItemIndicator: MenuRadioItemIndicator,
  CheckboxItem: MenuCheckboxItem,
  CheckboxItemIndicator: MenuCheckboxItemIndicator,
  Arrow: MenuArrow,
  Viewport: MenuViewport,
  FilterProvider: MenuFilterProvider,
  Input: MenuInput,
  Clear: MenuClear,
  Empty: MenuEmpty,
  List: MenuList,
};

export type { MenubarProps } from "./menubar-root";
export type { MenubarTriggerProps } from "./menubar-trigger";
