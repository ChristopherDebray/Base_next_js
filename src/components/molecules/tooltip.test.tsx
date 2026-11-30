import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Tooltip } from "./tooltip";

function renderTooltip() {
  render(
    <Tooltip content="Explication">
      {(triggerProps) => (
        <button type="button" {...triggerProps}>
          Aide
        </button>
      )}
    </Tooltip>,
  );
  return screen.getByRole("button", { name: "Aide" });
}

const tooltip = () => screen.getByRole("tooltip", { hidden: true });

describe("Tooltip", () => {
  it("décrit le déclencheur même fermée", () => {
    const trigger = renderTooltip();

    expect(trigger).toHaveAccessibleDescription("Explication");
    expect(tooltip()).not.toBeVisible();
  });

  it("s'ouvre au survol et se ferme quand la souris sort", async () => {
    const trigger = renderTooltip();

    await userEvent.hover(trigger);
    expect(tooltip()).toBeVisible();
    await userEvent.unhover(trigger);

    expect(tooltip()).not.toBeVisible();
  });

  it("s'ouvre au focus clavier et se ferme avec Escape", async () => {
    renderTooltip();

    await userEvent.tab();
    expect(tooltip()).toBeVisible();
    await userEvent.keyboard("{Escape}");

    expect(tooltip()).not.toBeVisible();
  });

  it("se ferme quand le focus part", async () => {
    renderTooltip();

    await userEvent.tab();
    await userEvent.tab();

    expect(tooltip()).not.toBeVisible();
  });
});
