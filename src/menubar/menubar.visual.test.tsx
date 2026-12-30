import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Menubar } from "@skeletal/menubar";

test("basic", async () => {
  const screen = await render(
    <div style={{ padding: "1rem" }} data-testid="basic">
      <Menubar.Root aria-label="Application menu">
        <Menubar.Menu>
          <Menubar.Trigger>File</Menubar.Trigger>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger>Edit</Menubar.Trigger>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger>View</Menubar.Trigger>
        </Menubar.Menu>
        <Menubar.Menu disabled>
          <Menubar.Trigger>Help</Menubar.Trigger>
        </Menubar.Menu>
      </Menubar.Root>
    </div>,
  );

  await expect.element(screen.getByTestId("basic")).toMatchScreenshot("menubar-basic");
});

test("vertical", async () => {
  const screen = await render(
    <div style={{ padding: "1rem", inlineSize: "12rem" }} data-testid="vertical">
      <Menubar.Root orientation="vertical" aria-label="Vertical menu">
        <Menubar.Menu>
          <Menubar.Trigger>File</Menubar.Trigger>
        </Menubar.Menu>
        <Menubar.Menu>
          <Menubar.Trigger>Edit</Menubar.Trigger>
        </Menubar.Menu>
        <Menubar.Menu disabled>
          <Menubar.Trigger>Help</Menubar.Trigger>
        </Menubar.Menu>
      </Menubar.Root>
    </div>,
  );

  await expect.element(screen.getByTestId("vertical")).toMatchScreenshot("menubar-vertical");
});
