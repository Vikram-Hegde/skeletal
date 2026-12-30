import type { PreviewCardViewportProps as BasePreviewCardViewportProps } from "@base-ui/react/preview-card";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./preview-card.module.css";

/**
 * A transition container for preview card content. Renders a `<div>` element.
 *
 * Only required when one popup can be opened by multiple triggers, its content
 * changes based on the trigger, and switching between them should animate.
 * Base UI wraps the current and outgoing content in `data-current` /
 * `data-previous` containers and sets `data-activation-direction` so the
 * viewport can slide content in from the direction of the newly active
 * trigger.
 *
 * Pair it with detached triggers that pass different `payload`s to a shared
 * `PreviewCard.Root` handle.
 */
export interface PreviewCardViewportProps extends BasePreviewCardViewportProps {}

export function PreviewCardViewport({ className, ...props }: PreviewCardViewportProps) {
  return (
    <BasePreviewCard.Viewport
      className={mergeClassName(styles["preview-card__viewport"], className)}
      {...props}
    />
  );
}
