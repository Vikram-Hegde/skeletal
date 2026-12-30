import type { PreviewCardArrowProps as BasePreviewCardArrowProps } from "@base-ui/react/preview-card";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./preview-card.module.css";

/**
 * A small arrow pointing from the popup to the trigger. Renders a `<div>`
 * element.
 *
 * Place it inside `<PreviewCard.Popup>` (before the content). It orients
 * itself based on the popup's `data-side` attribute, so it works for any
 * placement. Keep `arrowPadding` on the positioner in sync so the arrow never
 * hangs off rounded corners.
 */
export interface PreviewCardArrowProps extends BasePreviewCardArrowProps {}

export function PreviewCardArrow({ className, ...props }: PreviewCardArrowProps) {
  return (
    <BasePreviewCard.Arrow
      className={mergeClassName(styles["preview-card__arrow"], className)}
      {...props}
    />
  );
}
