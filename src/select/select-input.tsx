import type { SelectInputProps as BaseSelectInputProps } from "@base-ui/react/select";
import { Select as BaseSelect } from "@base-ui/react/select";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./select.module.css";

/**
 * A search field that filters the select items. Renders an `<input>` element.
 *
 * Requires the select to be wrapped in `<Select.FilterProvider>`. Place it as
 * the first child of `<Select.Popup>` so `<Select.Clear>` overlays its end
 * edge, and label it with `aria-label`, `aria-labelledby`, or a visible
 * `<label>`. When filtering, the popup drops `alignItemWithTrigger` behavior
 * and focuses the input on click/keyboard open (not on touch).
 *
 * Accepts all Base UI input props (`placeholder`, `value`, `defaultValue`, ...).
 */
export interface SelectInputProps extends BaseSelectInputProps {}

export function SelectInput({ className, ...props }: SelectInputProps) {
  return (
    <BaseSelect.Input
      className={mergeClassName(styles.select__input, className)}
      {...props}
    />
  );
}
