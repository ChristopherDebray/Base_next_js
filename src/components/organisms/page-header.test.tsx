import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PageHeader } from "./page-header";

describe("PageHeader", () => {
  it("affiche le titre comme h1 et la description", () => {
    render(<PageHeader title="Titre" description="Sous-titre" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Titre" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Sous-titre")).toBeInTheDocument();
  });

  it("n'affiche pas de description quand elle est absente", () => {
    render(<PageHeader title="Titre" />);
    expect(screen.queryByText("Sous-titre")).not.toBeInTheDocument();
  });

  it("affiche les actions", () => {
    render(
      <PageHeader
        title="Titre"
        actions={<button type="button">Ajouter</button>}
      />,
    );
    expect(screen.getByRole("button", { name: "Ajouter" })).toBeInTheDocument();
  });
});
