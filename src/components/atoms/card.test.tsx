import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Card } from "./card";

describe("Card", () => {
  it("rend son contenu et transmet les attributs", () => {
    render(<Card aria-label="Résumé">Contenu</Card>);

    expect(screen.getByLabelText("Résumé")).toHaveTextContent("Contenu");
  });
});
