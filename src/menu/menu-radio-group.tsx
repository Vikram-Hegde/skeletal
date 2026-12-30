import type { MenuRadioGroupProps as BaseMenuRadioGroupProps } from "@base-ui/react/menu";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./menu.module.css";

/**
 * Groups `Menu.RadioItem`s so selecting one deselects the others. Renders a
 * `<div>` element.
 *
 * Accepts all Base UI radio-group props: `value`, `defaultValue`, and
 * `onValueChange` for controlled/uncontrolled selection, plus `disabled`.
 * The value type is generic and inferred from `value` / `defaultValue` /
 * `onValueChange`, so callbacks are typed to your value union — for example
 * `<Menu.RadioGroup value={sort} onValueChange={setSort}>` where `sort` is
 * `'date' | 'name'`.
 *
 * Rendered with `display: contents` so its items participate directly in the
 * popup grid, letting radio items share the tick-mark column via subgrid.
 *
 * @default disabled = false
 */
export interface MenuRadioGroupProps<Value = any> extends BaseMenuRadioGroupProps<Value> {}

export function MenuRadioGroup<Value = any>({
  className,
  ...props
}: MenuRadioGroupProps<Value>) {
  return (
    <BaseMenu.RadioGroup<Value>
      className={mergeClassName(styles["menu__radio-group"], className)}
      {...props}
    />
  );
}
