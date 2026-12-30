import type { SelectClearProps as BaseSelectClearProps } from "@base-ui/react/select";
import { Select as BaseSelect } from "@base-ui/react/select";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./select.module.css";

/**
 * A button that clears the filter query (not the selected value). Renders a
 * `<button>` element only while the input has text.
 *
 * Requires the select to be wrapped in `<Select.FilterProvider>`. It is
 * overlaid on the end edge of `<Select.Input>`, so pass an icon child and an
 * `aria-label` (e.g. `Clear filter`) rather than relying on visible text.
 */
export interface SelectClearProps extends BaseSelectClearProps {}

export function SelectClear({ className, ...props }: SelectClearProps) {
  return (
    <BaseSelect.Clear className={mergeClassName(styles.select__clear, className)} {...props} />
  );
}
