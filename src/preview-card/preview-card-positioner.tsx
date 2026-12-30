import type { PreviewCardPositionerProps as BasePreviewCardPositionerProps } from "@base-ui/react/preview-card";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./preview-card.module.css";

/**
 * Positions the preview card popup against its trigger. Renders a `<div>`
 * element.
 *
 * Accepts all Base UI positioner props: `side`, `align`, `sideOffset`,
 * `alignOffset`, `collisionAvoidance`, `collisionBoundary`, `collisionPadding`,
 * `sticky`, `positionMethod`, `arrowPadding`, `anchor`, and
 * `disableAnchorTracking`.
 *
 * `side` may flip automatically to avoid collisions (default `'bottom'`).
 * `align` controls the cross-axis placement — use `'start'` to align the
 * popup's leading edge with the trigger. Pair `sideOffset` with
 * `<PreviewCard.Arrow>` so the arrow has room to point at the trigger.
 *
 * The positioner exposes `--positioner-width`, `--positioner-height`,
 * `--available-width`, and `--available-height` CSS variables, and freezes to
 * the measured size so content changes animate smoothly between triggers.
 *
 * @default side = 'bottom'
 * @default align = 'center'
 * @default sideOffset = 8
 */
export interface PreviewCardPositionerProps extends BasePreviewCardPositionerProps {}

export function PreviewCardPositioner({
  className,
  sideOffset = 8,
  ...props
}: PreviewCardPositionerProps) {
  return (
    <BasePreviewCard.Positioner
      className={mergeClassName(styles["preview-card__positioner"], className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}
