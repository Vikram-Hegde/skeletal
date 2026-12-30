import type { PreviewCardTriggerProps as BasePreviewCardTriggerProps } from "@base-ui/react/preview-card";
import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { mergeClassName } from "@skeletal/lib/merge-class-name";
import styles from "./preview-card.module.css";

/**
 * The link that opens the preview card. Renders an `<a>` element.
 *
 * Unlike `Popover.Trigger`, this is intentionally a plain link styled as
 * underlined text rather than a `Button` — preview cards enhance links, so the
 * trigger keeps anchor semantics (`href`, `target`, middle-click, etc.).
 *
 * Accepts all Base UI trigger props: `href`, `handle`, `payload`, `delay`,
 * `closeDelay`, `id`, `className`, `style`, and `render`. `className` and
 * `style` may be functions of the trigger state. The trigger carries
 * `data-popup-open` while its preview card is open.
 *
 * `payload` passes data to the root's render-function `children` when using a
 * shared or detached handle, letting several links drive one popup with
 * different content. Tune the open/close timing with `delay` and `closeDelay`
 * (Base UI defaults are `600` and `300` ms).
 *
 * @default delay = 600
 * @default closeDelay = 300
 */
export interface PreviewCardTriggerProps<Payload = unknown>
  extends BasePreviewCardTriggerProps<Payload> {}

export function PreviewCardTrigger<Payload>({
  className,
  ...props
}: PreviewCardTriggerProps<Payload>) {
  return (
    <BasePreviewCard.Trigger
      className={mergeClassName(styles["preview-card__trigger"], className)}
      {...props}
    />
  );
}
