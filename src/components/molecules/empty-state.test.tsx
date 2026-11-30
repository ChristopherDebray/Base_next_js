import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("affiche le titre dans une région de statut", () => {
    render(<EmptyState title="Rien ici" />);

    expect(screen.getByRole("status")).toHaveTextContent("Rien ici");
  });

  it("affiche la description et l'action quand elles sont fournies", () => {
    render(
      <EmptyState
        title="Rien ici"
        description="Ajoutez un élément."
        action={<button type="button">Ajouter</button>}
      />,
    );

    expect(screen.getByText("Ajoutez un élément.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ajouter" })).toBeInTheDocument();
  });
});
