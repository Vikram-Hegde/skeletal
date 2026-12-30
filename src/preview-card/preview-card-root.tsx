import type { PreviewCardRootProps } from "@base-ui/react/preview-card";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";

/**
 * Groups all parts of the preview card. Renders no DOM element.
 *
 * All Base UI root props are supported: `open`, `defaultOpen`, `onOpenChange`,
 * `onOpenChangeComplete`, `triggerId`, `defaultTriggerId`, `handle`,
 * `actionsRef`, and `children` (or a render function receiving the active
 * trigger's `payload`).
 *
 * The preview card opens on hover or focus of its trigger and closes on
 * pointer leave, blur, outside press, or Escape. Use `open` + `onOpenChange`
 * to control it; otherwise it is uncontrolled. Pair it with a detached
 * `PreviewCard.Trigger` via `PreviewCard.createHandle()` when the trigger
 * lives outside the root.
 *
 * Preview card content is supplementary and visual-only — it is never
 * keyboard or screen-reader navigable. Keep essential information at the
 * link's destination and use `Popover` for interactive content.
 *
 * @default defaultOpen = false
 */
export interface PreviewCardProps<Payload = unknown> extends PreviewCardRootProps<Payload> {}

export function PreviewCardRoot<Payload>(props: PreviewCardProps<Payload>) {
  return <BasePreviewCard.Root {...props} />;
}
