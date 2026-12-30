import { Check } from "@phosphor-icons/react";
import { Icon, Menubar } from "@skeletal";
import { useState } from "react";
import type { Doc } from "@/docs/types";

function BasicMenubar() {
  return (
    <Menubar.Root aria-label="Application menu">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner sideOffset={6}>
            <Menubar.Popup>
              <Menubar.Item>New</Menubar.Item>
              <Menubar.Item>Open…</Menubar.Item>
              <Menubar.Item>Save</Menubar.Item>
              <Menubar.Separator />
              <Menubar.Item>Print…</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner sideOffset={6}>
            <Menubar.Popup>
              <Menubar.Item>Undo</Menubar.Item>
              <Menubar.Item>Redo</Menubar.Item>
              <Menubar.Separator />
              <Menubar.Item>Cut</Menubar.Item>
              <Menubar.Item>Copy</Menubar.Item>
              <Menubar.Item>Paste</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner sideOffset={6}>
            <Menubar.Popup>
              <Menubar.Item>Zoom In</Menubar.Item>
              <Menubar.Item>Zoom Out</Menubar.Item>
              <Menubar.Item>Reset Zoom</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

function ToggleMenubar() {
  const [minimap, setMinimap] = useState(true);
  const [search, setSearch] = useState(false);
  const [layout, setLayout] = useState("tiled");
  return (
    <Menubar.Root aria-label="View options">
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner sideOffset={6}>
            <Menubar.Popup>
              <Menubar.Group>
                <Menubar.GroupLabel>Panels</Menubar.GroupLabel>
                <Menubar.CheckboxItem checked={minimap} onCheckedChange={setMinimap}>
                  <Menubar.CheckboxItemIndicator>
                    <Icon name={Check} size={14} />
                  </Menubar.CheckboxItemIndicator>
                  Minimap
                </Menubar.CheckboxItem>
                <Menubar.CheckboxItem checked={search} onCheckedChange={setSearch}>
                  <Menubar.CheckboxItemIndicator>
                    <Icon name={Check} size={14} />
                  </Menubar.CheckboxItemIndicator>
                  Search panel
                </Menubar.CheckboxItem>
              </Menubar.Group>
              <Menubar.Separator />
              <Menubar.RadioGroup value={layout} onValueChange={setLayout}>
                <Menubar.RadioItem value="single">
                  <Menubar.RadioItemIndicator>
                    <Icon name={Check} size={14} />
                  </Menubar.RadioItemIndicator>
                  Single editor
                </Menubar.RadioItem>
                <Menubar.RadioItem value="tiled">
                  <Menubar.RadioItemIndicator>
                    <Icon name={Check} size={14} />
                  </Menubar.RadioItemIndicator>
                  Tiled editors
                </Menubar.RadioItem>
              </Menubar.RadioGroup>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

function SubmenuMenubar() {
  return (
    <Menubar.Root aria-label="Export menu">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner sideOffset={6}>
            <Menubar.Popup>
              <Menubar.Item>New</Menubar.Item>
              <Menubar.SubmenuRoot>
                <Menubar.SubmenuTrigger>Export</Menubar.SubmenuTrigger>
                <Menubar.Portal>
                  <Menubar.Positioner sideOffset={4} alignOffset={-4}>
                    <Menubar.Popup>
                      <Menubar.Item>PDF</Menubar.Item>
                      <Menubar.Item>PNG</Menubar.Item>
                      <Menubar.Item>SVG</Menubar.Item>
                    </Menubar.Popup>
                  </Menubar.Positioner>
                </Menubar.Portal>
              </Menubar.SubmenuRoot>
              <Menubar.Separator />
              <Menubar.Item>Close</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

function VerticalMenubar() {
  return (
    <Menubar.Root orientation="vertical" aria-label="Side menu" style={{ inlineSize: "10rem" }}>
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner sideOffset={6}>
            <Menubar.Popup>
              <Menubar.Item>New</Menubar.Item>
              <Menubar.Item>Open…</Menubar.Item>
              <Menubar.Item>Save</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner sideOffset={6}>
            <Menubar.Popup>
              <Menubar.Item>Undo</Menubar.Item>
              <Menubar.Item>Copy</Menubar.Item>
              <Menubar.Item>Paste</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
      <Menubar.Menu disabled>
        <Menubar.Trigger>Help</Menubar.Trigger>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

export const menubarDoc: Doc = {
  id: "menubar",
  group: "Components",
  name: "Menubar",
  blurb:
    "An application menu bar: a persistent row of menu triggers with roving focus and arrow-key navigation between menus. Assemble as Menubar.Root, one Menubar.Menu per top-level menu, then the same parts as Menu (Trigger, Portal, Positioner, Popup, Item, Submenu, checkboxes/radios).",
  examples: [
    {
      title: "Basic",
      code: `import { Menubar } from "@vikram-hegde/skeletal";

<Menubar.Root aria-label="Application menu">
  <Menubar.Menu>
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Portal>
      <Menubar.Positioner sideOffset={6}>
        <Menubar.Popup>
          <Menubar.Item>New</Menubar.Item>
          <Menubar.Item>Open…</Menubar.Item>
          <Menubar.Item>Save</Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item>Print…</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Positioner>
    </Menubar.Portal>
  </Menubar.Menu>
  <Menubar.Menu>
    <Menubar.Trigger>Edit</Menubar.Trigger>
    <Menubar.Portal>
      <Menubar.Positioner sideOffset={6}>
        <Menubar.Popup>
          <Menubar.Item>Undo</Menubar.Item>
          <Menubar.Item>Copy</Menubar.Item>
          <Menubar.Item>Paste</Menubar.Item>
        </Menubar.Popup>
      </Menubar.Positioner>
    </Menubar.Portal>
  </Menubar.Menu>
</Menubar.Root>`,
      demo: <BasicMenubar />,
    },
    {
      title: "Checkboxes and radio group",
      code: `<Menubar.Group>
  <Menubar.GroupLabel>Panels</Menubar.GroupLabel>
  <Menubar.CheckboxItem checked={minimap} onCheckedChange={setMinimap}>
    <Menubar.CheckboxItemIndicator>
      <Icon name={Check} size={14} />
    </Menubar.CheckboxItemIndicator>
    Minimap
  </Menubar.CheckboxItem>
</Menubar.Group>
<Menubar.Separator />
<Menubar.RadioGroup value={layout} onValueChange={setLayout}>
  <Menubar.RadioItem value="single">
    <Menubar.RadioItemIndicator>
      <Icon name={Check} size={14} />
    </Menubar.RadioItemIndicator>
    Single editor
  </Menubar.RadioItem>
  <Menubar.RadioItem value="tiled">
    <Menubar.RadioItemIndicator>
      <Icon name={Check} size={14} />
    </Menubar.RadioItemIndicator>
    Tiled editors
  </Menubar.RadioItem>
</Menubar.RadioGroup>`,
      demo: <ToggleMenubar />,
    },
    {
      title: "Submenu",
      code: `<Menubar.SubmenuRoot>
  <Menubar.SubmenuTrigger>Export</Menubar.SubmenuTrigger>
  <Menubar.Portal>
    <Menubar.Positioner sideOffset={4} alignOffset={-4}>
      <Menubar.Popup>
        <Menubar.Item>PDF</Menubar.Item>
        <Menubar.Item>PNG</Menubar.Item>
        <Menubar.Item>SVG</Menubar.Item>
      </Menubar.Popup>
    </Menubar.Positioner>
  </Menubar.Portal>
</Menubar.SubmenuRoot>`,
      demo: <SubmenuMenubar />,
    },
    {
      title: "Vertical and disabled",
      code: `<Menubar.Root orientation="vertical" aria-label="Side menu">
  <Menubar.Menu>
    <Menubar.Trigger>File</Menubar.Trigger>
    …
  </Menubar.Menu>
  <Menubar.Menu>
    <Menubar.Trigger>Edit</Menubar.Trigger>
    …
  </Menubar.Menu>
  <Menubar.Menu disabled>
    <Menubar.Trigger>Help</Menubar.Trigger>
  </Menubar.Menu>
</Menubar.Root>`,
      demo: <VerticalMenubar />,
    },
  ],
  props: [
    {
      name: "orientation",
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      description:
        "Direction of the bar and its arrow-key navigation. Vertical stacks triggers in a column.",
    },
    {
      name: "disabled",
      type: "boolean",
      default: "false",
      description: "Disables the whole menubar at once.",
    },
    {
      name: "modal",
      type: "boolean",
      default: "true",
      description: "Modal state when a menu is open. Set false for a non-blocking bar.",
    },
    {
      name: "loopFocus",
      type: "boolean",
      default: "true",
      description: "Wrap keyboard focus from the last trigger to the first when navigating.",
    },
    {
      name: "Menu",
      type: "MenuRootProps",
      default: "—",
      description:
        "One Base UI menu root per top-level menu; accepts open/defaultOpen/onOpenChange/disabled and holds the Trigger and Popup.",
    },
    {
      name: "Trigger",
      type: "MenubarTriggerProps",
      default: "variant='ghost', size='sm'",
      description:
        "Reuses Button; accepts variant, size, fullWidth, payload. Opens on click, Enter/Space, or ArrowDown.",
    },
    {
      name: "Positioner.side / align",
      type: "'top' | 'bottom' | 'left' | 'right' / 'start' | 'center' | 'end'",
      default: "'bottom' / 'center'",
      description: "Popup placement; flips automatically on collision. sideOffset defaults to 8.",
    },
    {
      name: "Item.danger",
      type: "boolean",
      default: "false",
      description: "Destructive styling for irreversible actions.",
    },
  ],
};
