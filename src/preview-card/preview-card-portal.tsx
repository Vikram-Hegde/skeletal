import type { PreviewCardPortalProps as BasePreviewCardPortalProps } from "@base-ui/react/preview-card";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./preview-card.module.css";

/**
 * Moves the preview card popup to a different part of the DOM, appended to
 * `<body>` by default. Renders a `<div>` element.
 *
 * `keepMounted` keeps the portal in the DOM while the preview card is closed
 * (useful for exit animations). `container` overrides the portal target.
 *
 * @default keepMounted = false
 */
export interface PreviewCardPortalProps extends BasePreviewCardPortalProps {}

export function PreviewCardPortal({ className, ...props }: PreviewCardPortalProps) {
  return (
    <BasePreviewCard.Portal
      className={mergeClassName(styles["preview-card__portal"], className)}
      {...props}
    />
  );
}
