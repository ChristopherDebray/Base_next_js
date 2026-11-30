import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Text } from "./text";

describe("Text", () => {
  it("rend un paragraphe par défaut", () => {
    render(<Text>Bonjour</Text>);
    expect(screen.getByText("Bonjour").tagName).toBe("P");
  });

  it("rend l'élément demandé via `as`", () => {
    render(
      <Text as="h1" variant="display">
        Titre
      </Text>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Titre",
    );
  });

  it("applique la classe de la variante et du ton", () => {
    render(
      <Text variant="caption" tone="danger">
        Erreur
      </Text>,
    );
    expect(screen.getByText("Erreur")).toHaveClass(
      "text-xs",
      "text-destructive",
    );
  });
});
