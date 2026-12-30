import type { PreviewCardBackdropProps as BasePreviewCardBackdropProps } from "@base-ui/react/preview-card";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./preview-card.module.css";

/**
 * A presentational overlay displayed beneath the preview card popup. Renders
 * a `<div>` element.
 *
 * The preview card is non-modal, so the backdrop does not block interaction —
 * it is a visual layer for dimming or scrim effects. It fades in and out via
 * the `data-open` / `data-starting-style` / `data-ending-style` attributes.
 */
export interface PreviewCardBackdropProps extends BasePreviewCardBackdropProps {}

export function PreviewCardBackdrop({ className, ...props }: PreviewCardBackdropProps) {
  return (
    <BasePreviewCard.Backdrop
      className={mergeClassName(styles["preview-card__backdrop"], className)}
      {...props}
    />
  );
}
