import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { PreviewCardArrow } from "./preview-card-arrow";
import { PreviewCardBackdrop } from "./preview-card-backdrop";
import { PreviewCardPortal } from "./preview-card-portal";
import { PreviewCardPositioner } from "./preview-card-positioner";
import { PreviewCardPopup } from "./preview-card-popup";
import { PreviewCardRoot } from "./preview-card-root";
import { PreviewCardTrigger } from "./preview-card-trigger";
import { PreviewCardViewport } from "./preview-card-viewport";

/**
 * Compound component for link preview cards (hover cards).
 *
 * Assemble the parts as properties of the object:
 *
 * ```tsx
 * import { PreviewCard } from '@vikram-hegde/skeletal'
 *
 * <PreviewCard.Root>
 *   <p>
 *     Read about{' '}
 *     <PreviewCard.Trigger href="https://en.wikipedia.org/wiki/Typography">
 *       typography
 *     </PreviewCard.Trigger>.
 *   </p>
 *   <PreviewCard.Portal>
 *     <PreviewCard.Positioner sideOffset={8}>
 *       <PreviewCard.Popup>
 *         <PreviewCard.Arrow />
 *         <strong>Typography</strong>
 *         <span>The art and science of arranging type.</span>
 *       </PreviewCard.Popup>
 *     </PreviewCard.Positioner>
 *   </PreviewCard.Portal>
 * </PreviewCard.Root>
 * ```
 *
 * The trigger is a plain link (`<a>`) so `href` navigation, middle-click, and
 * keyboard focus keep working. Hovering or focusing the trigger opens the
 * preview after a short delay (`delay` / `closeDelay` on the trigger); moving
 * the pointer onto the popup keeps it open.
 *
 * Preview card content is supplementary and visual-only — it is not keyboard
 * or screen-reader navigable — so keep the essential information at the
 * link's destination. Use `Popover` for interactive or essential content.
 *
 * Detached triggers are supported via `PreviewCard.createHandle()`:
 *
 * ```tsx
 * const handle = PreviewCard.createHandle<{ title: string }>();
 * <PreviewCard.Trigger handle={handle} payload={{ title: 'Docs' }} href="/docs">
 *   Docs
 * </PreviewCard.Trigger>
 * <PreviewCard.Root handle={handle}>
 *   {({ payload }) => (…)}
 * </PreviewCard.Root>
 * ```
 *
 * All parts are thin styled wrappers over Base UI's `PreviewCard`, so every
 * Base UI prop, `render` override, and ref behaves the same. Part prop types
 * are exported separately (`PreviewCardProps`, `PreviewCardPopupProps`, etc.).
 */
export const PreviewCard = {
  Root: PreviewCardRoot,
  Trigger: PreviewCardTrigger,
  Portal: PreviewCardPortal,
  Backdrop: PreviewCardBackdrop,
  Positioner: PreviewCardPositioner,
  Popup: PreviewCardPopup,
  Arrow: PreviewCardArrow,
  Viewport: PreviewCardViewport,
  createHandle: BasePreviewCard.createHandle,
};

/** The handle created by `PreviewCard.createHandle()`, for typing detached triggers. */
export type PreviewCardHandle<Payload> = BasePreviewCard.Handle<Payload>;

export type { PreviewCardArrowProps } from "./preview-card-arrow";
export type { PreviewCardBackdropProps } from "./preview-card-backdrop";
export type { PreviewCardPortalProps } from "./preview-card-portal";
export type { PreviewCardPositionerProps } from "./preview-card-positioner";
export type { PreviewCardPopupProps } from "./preview-card-popup";
export type { PreviewCardProps } from "./preview-card-root";
export type { PreviewCardTriggerProps } from "./preview-card-trigger";
export type { PreviewCardViewportProps } from "./preview-card-viewport";
