import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Tabs } from "./tabs";

const tabs = [
  { value: "a", label: "Alpha", content: "Contenu A" },
  { value: "b", label: "Beta", content: "Contenu B" },
  { value: "c", label: "Gamma", content: "Contenu C" },
];

const selected = () => screen.getByRole("tab", { selected: true });

describe("Tabs", () => {
  it("affiche le premier panneau par défaut", () => {
    render(<Tabs label="Sections" tabs={tabs} />);

    expect(screen.getByRole("tablist", { name: "Sections" })).toBeVisible();
    expect(screen.getByRole("tabpanel", { name: "Alpha" })).toHaveTextContent(
      "Contenu A",
    );
  });

  it("change de panneau au clic", async () => {
    render(<Tabs label="Sections" tabs={tabs} />);

    await userEvent.click(screen.getByRole("tab", { name: "Beta" }));

    expect(screen.getByRole("tabpanel")).toHaveTextContent("Contenu B");
  });

  it.each([
    ["{ArrowRight}", "Beta"],
    ["{ArrowLeft}", "Gamma"],
    ["{End}", "Gamma"],
    ["{End}{Home}", "Alpha"],
  ])("déplace la sélection et le focus avec %s", async (keys, expected) => {
    render(<Tabs label="Sections" tabs={tabs} />);

    await userEvent.tab();
    await userEvent.keyboard(keys);

    expect(selected()).toHaveTextContent(expected);
    expect(selected()).toHaveFocus();
  });

  it("n'inclut qu'un onglet dans l'ordre de tabulation", () => {
    render(<Tabs label="Sections" tabs={tabs} defaultValue="b" />);

    expect(
      screen.getAllByRole("tab").map((tab) => tab.getAttribute("tabindex")),
    ).toEqual(["-1", "0", "-1"]);
  });
});
