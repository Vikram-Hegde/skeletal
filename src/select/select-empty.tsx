import type { SelectEmptyProps as BaseSelectEmptyProps } from "@base-ui/react/select";
import { Select as BaseSelect } from "@base-ui/react/select";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./select.module.css";

/**
 * A message shown when no items match the filter query. Renders a `<div>`
 * element.
 *
 * Requires the select to be wrapped in `<Select.FilterProvider>`. Place it
 * after `<Select.Input>` and before `<Select.List>`.
 */
export interface SelectEmptyProps extends BaseSelectEmptyProps {}

export function SelectEmpty({ className, ...props }: SelectEmptyProps) {
  return (
    <BaseSelect.Empty className={mergeClassName(styles.select__empty, className)} {...props} />
  );
}
