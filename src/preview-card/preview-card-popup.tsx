import type { PreviewCardPopupProps as BasePreviewCardPopupProps } from "@base-ui/react/preview-card";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./preview-card.module.css";

/**
 * The preview card panel that holds the link preview content. Renders a
 * `<div>` element.
 *
 * Accepts all Base UI popup props. Content animates in and out via the
 * `data-starting-style` / `data-ending-style` transitions, and `data-instant`
 * skips the animation for instant dismiss/focus changes. Sizes to its content
 * with a max inline-size of `22rem`; pass a `className` or `style` to
 * constrain or widen it. Supports `--popup-width`, `--popup-height`, and
 * `--available-width` from the positioner for responsive sizing and content
 * transitions.
 *
 * Content is not keyboard or screen-reader navigable — keep it supplementary
 * (title, description, thumbnail, metadata) and put the real destination at
 * the trigger's `href`.
 */
export interface PreviewCardPopupProps extends BasePreviewCardPopupProps {}

export function PreviewCardPopup({ className, ...props }: PreviewCardPopupProps) {
  return (
    <BasePreviewCard.Popup
      className={mergeClassName(styles["preview-card__popup"], className)}
      {...props}
    />
  );
}
