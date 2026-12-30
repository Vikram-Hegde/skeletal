import type { TooltipProviderProps as BaseTooltipProviderProps } from "@base-ui/react/tooltip";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

/**
 * Provides a shared delay for a group of tooltips. Renders no DOM element.
 *
 * Wrap several `Tooltip.Root`s in one `Tooltip.Provider` so that, once a
 * tooltip in the group has opened, the next one opens instantly when the
 * pointer moves to it (within `timeout` ms) instead of re-waiting the full
 * hover `delay`.
 *
 * `delay` and `closeDelay` on the provider set group-wide defaults for its
 * triggers; each trigger can still override them with its own props.
 *
 * @default delay = 600 (on each trigger unless set on the provider)
 * @default closeDelay = 0 (on each trigger unless set on the provider)
 * @default timeout = 400
 */
export interface TooltipProviderProps extends BaseTooltipProviderProps {}

export function TooltipProvider({ timeout = 400, ...props }: TooltipProviderProps) {
  return <BaseTooltip.Provider timeout={timeout} {...props} />;
}
