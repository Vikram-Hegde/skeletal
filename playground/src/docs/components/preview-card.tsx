import { Cluster, PreviewCard, Stack } from "@skeletal";
import type { Doc } from "@/docs/types";

const detachedPreviewCard = PreviewCard.createHandle<{
  title: string;
  description: string;
}>();

function BasicPreviewCard() {
  return (
    <p style={{ margin: 0, fontSize: "0.9375rem", lineHeight: 1.6, maxInlineSize: "34rem" }}>
      The principles of good{" "}
      <PreviewCard.Root>
        <PreviewCard.Trigger
          href="https://en.wikipedia.org/wiki/Typography"
          target="_blank"
          rel="noreferrer"
        >
          typography
        </PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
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
      </PreviewCard.Root>{" "}
      remain in the digital age.
    </p>
  );
}

function PlacementPreviewCard() {
  const sides = ["top", "right", "bottom", "left"] as const;
  return (
    <Cluster space="1rem">
      {sides.map((side) => (
        <PreviewCard.Root key={side}>
          <PreviewCard.Trigger href={`#${side}`}>{side}</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner side={side}>
              <PreviewCard.Popup>
                <PreviewCard.Arrow />
                <span style={{ fontSize: "0.8125rem" }}>Preview placed on {side}.</span>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      ))}
    </Cluster>
  );
}

function DetachedPreviewCard() {
  return (
    <Stack space="0.5rem" style={{ maxInlineSize: "34rem" }}>
      <p style={{ margin: 0, fontSize: "0.9375rem", lineHeight: 1.6 }}>
        Discover{" "}
        <PreviewCard.Trigger
          handle={detachedPreviewCard}
          href="#design"
          payload={{
            title: "Design",
            description:
              "The concept or proposal for an object, process, or system.",
          }}
        >
          design
        </PreviewCard.Trigger>
        , or{" "}
        <PreviewCard.Trigger
          handle={detachedPreviewCard}
          href="#art"
          payload={{
            title: "Art",
            description:
              "A diverse range of cultural activity centered around creative expression.",
          }}
        >
          art
        </PreviewCard.Trigger>
        . Both links point at one detached preview card.
      </p>
      <PreviewCard.Root handle={detachedPreviewCard}>
        {({ payload }) => (
          <PreviewCard.Portal>
            <PreviewCard.Positioner>
              <PreviewCard.Popup>
                <PreviewCard.Arrow />
                <PreviewCard.Viewport>
                  {payload ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                      <strong style={{ fontSize: "0.875rem" }}>{payload.title}</strong>
                      <span
                        style={{
                          fontSize: "0.8125rem",
                          lineHeight: 1.5,
                          color: "var(--sk-muted-foreground)",
                        }}
                      >
                        {payload.description}
                      </span>
                    </div>
                  ) : null}
                </PreviewCard.Viewport>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        )}
      </PreviewCard.Root>
    </Stack>
  );
}

function RichPreviewCard() {
  return (
    <p style={{ margin: 0, fontSize: "0.9375rem", lineHeight: 1.6, maxInlineSize: "34rem" }}>
      Try the new{" "}
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#release-notes">release notes</PreviewCard.Trigger>
        <PreviewCard.Portal>
          <PreviewCard.Positioner>
            <PreviewCard.Popup>
              <PreviewCard.Arrow />
              <Cluster space="0.625rem" align="flex-start">
                <span className="docs-avatar">VH</span>
                <span style={{ display: "flex", flexDirection: "column", gap: "0.125rem" }}>
                  <strong style={{ fontSize: "0.875rem" }}>Skeletal 0.2</strong>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--sk-muted-foreground)",
                    }}
                  >
                    @vikram-hegde/skeletal
                  </span>
                </span>
              </Cluster>
              <span
                style={{
                  fontSize: "0.8125rem",
                  lineHeight: 1.5,
                  color: "var(--sk-muted-foreground)",
                }}
              >
                Composable primitives, CSS Modules, and token-driven theming. Base UI owns behavior;
                skeletal is a styling layer only.
              </span>
              <Cluster space="0.375rem">
                <span className="docs-tag">CSS Modules</span>
                <span className="docs-tag">Base UI</span>
                <span className="docs-tag">Tokens</span>
              </Cluster>
            </PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
      </PreviewCard.Root>{" "}
      to see what changed.
    </p>
  );
}

export const previewCardDoc: Doc = {
  id: "preview-card",
  group: "Components",
  name: "PreviewCard",
  blurb:
    "A link that reveals a rich preview on hover or focus without interrupting keyboard or screen-reader navigation. Assemble parts as PreviewCard.Root, .Trigger, .Portal, .Backdrop, .Positioner, .Popup, .Arrow, .Viewport — plus .createHandle for detached triggers.",
  examples: [
    {
      title: "Basic link preview",
      code: `import { PreviewCard } from "@vikram-hegde/skeletal";

<PreviewCard.Root>
  <PreviewCard.Trigger
    href="https://en.wikipedia.org/wiki/Typography"
    target="_blank"
  >
    typography
  </PreviewCard.Trigger>
  <PreviewCard.Portal>
    <PreviewCard.Positioner>
      <PreviewCard.Popup>
        <PreviewCard.Arrow />
        <strong>Typography</strong>
        <span>The art and science of arranging type.</span>
      </PreviewCard.Popup>
    </PreviewCard.Positioner>
  </PreviewCard.Portal>
</PreviewCard.Root>`,
      demo: <BasicPreviewCard />,
    },
    {
      title: "Placement",
      code: `<PreviewCard.Root>
  <PreviewCard.Trigger href="/design">design</PreviewCard.Trigger>
  <PreviewCard.Portal>
    <PreviewCard.Positioner side="right" sideOffset={8}>
      <PreviewCard.Popup>
        <PreviewCard.Arrow />
        Preview placed on the right.
      </PreviewCard.Popup>
    </PreviewCard.Positioner>
  </PreviewCard.Portal>
</PreviewCard.Root>`,
      demo: <PlacementPreviewCard />,
    },
    {
      title: "Detached triggers with payload",
      code: `const handle = PreviewCard.createHandle<{ title: string; description: string }>();

<PreviewCard.Trigger
  handle={handle}
  href="#design"
  payload={{ title: "Design", description: "The concept or proposal for a system." }}
>
  design
</PreviewCard.Trigger>

<PreviewCard.Root handle={handle}>
  {({ payload }) => (
    <PreviewCard.Portal>
      <PreviewCard.Positioner>
        <PreviewCard.Popup>
          <PreviewCard.Arrow />
          <PreviewCard.Viewport>
            <strong>{payload?.title}</strong>
            <span>{payload?.description}</span>
          </PreviewCard.Viewport>
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  )}
</PreviewCard.Root>`,
      demo: <DetachedPreviewCard />,
    },
    {
      title: "Rich content",
      code: `<PreviewCard.Popup>
  <PreviewCard.Arrow />
  <Cluster space="0.625rem" align="flex-start">
    <span className="docs-avatar">VH</span>
    <span>
      <strong>Skeletal 0.2</strong>
      <span>@vikram-hegde/skeletal</span>
    </span>
  </Cluster>
  <p>Composable primitives, CSS Modules, and token-driven theming.</p>
  <Cluster space="0.375rem">
    <span className="docs-tag">CSS Modules</span>
    <span className="docs-tag">Base UI</span>
  </Cluster>
</PreviewCard.Popup>`,
      demo: <RichPreviewCard />,
    },
  ],
  props: [
    {
      name: "open / defaultOpen",
      type: "boolean",
      default: "false",
      description: "Controlled / uncontrolled open state.",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      default: "—",
      description: "Called when the preview card opens or closes.",
    },
    {
      name: "Trigger",
      type: "AnchorProps",
      default: "delay=600, closeDelay=300",
      description:
        "Renders an <a> styled as an underlined link, not a Button; accepts href, handle, payload, delay, closeDelay.",
    },
    {
      name: "Positioner.side / align",
      type: "'top' | 'bottom' | 'left' | 'right' / 'start' | 'center' | 'end'",
      default: "'bottom' / 'center'",
      description: "Popup placement; side flips automatically on collision.",
    },
    {
      name: "Positioner.sideOffset",
      type: "number | OffsetFunction",
      default: "8",
      description: "Distance between the trigger and the popup.",
    },
    {
      name: "Popup",
      type: "div props",
      default: "max width 22rem",
      description:
        "Preview panel; content is supplementary and not keyboard or screen-reader navigable.",
    },
    {
      name: "Viewport",
      type: "div props",
      default: "—",
      description:
        "Clips and slides content when one popup switches between triggers (detached handles with payloads).",
    },
    {
      name: "createHandle",
      type: "() => PreviewCardHandle",
      default: "—",
      description: "Links a Root with triggers rendered outside of it (detached triggers).",
    },
  ],
};
