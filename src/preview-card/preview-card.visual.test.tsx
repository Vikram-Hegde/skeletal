import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { PreviewCard } from "@skeletal/preview-card";

test("trigger states", async () => {
  const screen = await render(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        padding: "1rem",
        fontSize: "0.9375rem",
        lineHeight: 1.6,
      }}
      data-testid="trigger-states"
    >
      <p style={{ margin: 0 }}>
        Closed:{" "}
        <PreviewCard.Root>
          <PreviewCard.Trigger href="#typography">typography</PreviewCard.Trigger>
        </PreviewCard.Root>
      </p>
      <p style={{ margin: 0 }}>
        Open:{" "}
        <PreviewCard.Root defaultOpen defaultTriggerId="preview-card-open-trigger">
          <PreviewCard.Trigger id="preview-card-open-trigger" href="#typography">
            typography
          </PreviewCard.Trigger>
        </PreviewCard.Root>
      </p>
    </div>,
  );

  await expect.element(screen.getByTestId("trigger-states")).toMatchScreenshot("preview-card-triggers");
});

test("open popup", async () => {
  const wrapper = document.createElement("div");
  wrapper.setAttribute("data-testid", "open-popup");
  wrapper.style.cssText =
    "position:relative;display:flex;justify-content:center;width:32rem;padding:10rem 8rem;";
  const triggerRoot = document.createElement("div");
  const portalHost = document.createElement("div");
  portalHost.style.display = "contents";
  wrapper.append(triggerRoot, portalHost);
  document.body.append(wrapper);

  const screen = await render(
    <PreviewCard.Root defaultOpen defaultTriggerId="preview-card-popup-trigger">
      <PreviewCard.Trigger id="preview-card-popup-trigger" href="#typography">
        typography
      </PreviewCard.Trigger>
      <PreviewCard.Portal container={portalHost}>
        <PreviewCard.Positioner side="bottom">
          <PreviewCard.Popup>
            <PreviewCard.Arrow />
            <strong style={{ fontSize: "0.875rem" }}>Typography</strong>
            <span
              style={{
                fontSize: "0.8125rem",
                lineHeight: 1.5,
                color: "var(--sk-muted-foreground)",
              }}
            >
              The art and science of arranging type to make written language legible, readable, and
              appealing.
            </span>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>,
    { container: triggerRoot },
  );

  await expect.element(screen.getByTestId("open-popup")).toMatchScreenshot("preview-card-open-popup");
  await screen.unmount();
  wrapper.remove();
});
