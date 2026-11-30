import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Badge } from "./badge";

describe("Badge", () => {
  it("affiche son contenu avec le ton neutre par défaut", () => {
    render(<Badge>Actif</Badge>);
    expect(screen.getByText("Actif")).toHaveClass("bg-secondary");
  });

  it("applique la classe du ton demandé", () => {
    render(<Badge tone="success">OK</Badge>);
    expect(screen.getByText("OK")).toHaveClass("text-success");
  });
});
