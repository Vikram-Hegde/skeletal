import type { SelectFilterProviderProps as BaseSelectFilterProviderProps } from "@base-ui/react/select";
import { Select as BaseSelect } from "@base-ui/react/select";

/**
 * Enables filtering for the select it wraps. Renders no DOM element.
 *
 * Wrap `<Select.Root>` in it, add `<Select.Input>` to the popup, and place the
 * items inside `<Select.List>`. Filtering does not clear a selected value that
 * is filtered out; `<Select.Value>` keeps rendering its label from `items`.
 *
 * Accepts all Base UI filter props: `filter`, `autoHighlight`, `locale`,
 * `defaultValue`, `value`, and `onValueChange`. Pass `filter={null}` when
 * rendering filtered items yourself. `autoHighlight="always"` highlights the
 * first match even while the query is empty. Use `Select.useFilter()` for
 * locale-aware matching helpers (`contains`, `startsWith`, `endsWith`).
 *
 * @default filter = match items containing the query, ignoring case, accents, and punctuation
 * @default autoHighlight = false
 */
export interface SelectFilterProviderProps extends BaseSelectFilterProviderProps {}

export function SelectFilterProvider(props: SelectFilterProviderProps) {
  return <BaseSelect.FilterProvider {...props} />;
}
