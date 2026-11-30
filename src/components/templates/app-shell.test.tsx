import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppShell } from "./app-shell";

describe("AppShell", () => {
  it("place un lien d'évitement vers le contenu", () => {
    render(
      <AppShell header={<header>Entête</header>} skipLinkLabel="Aller">
        Contenu
      </AppShell>,
    );

    expect(screen.getByRole("link", { name: "Aller" })).toHaveAttribute(
      "href",
      "#content",
    );
    expect(screen.getByText("Contenu")).toHaveAttribute("id", "content");
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  });

  it("affiche la barre latérale quand elle est fournie", () => {
    render(
      <AppShell header={null} sidebar={<nav>Menu</nav>} skipLinkLabel="Aller">
        Contenu
      </AppShell>,
    );

    expect(screen.getByRole("complementary")).toHaveTextContent("Menu");
  });
});
