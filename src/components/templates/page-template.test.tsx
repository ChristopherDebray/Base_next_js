import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PageTemplate } from "./page-template";

describe("PageTemplate", () => {
  it("place l'en-tête et le contenu dans la page", () => {
    render(
      <PageTemplate header={<h1>En-tête</h1>}>
        <p>Contenu</p>
      </PageTemplate>,
    );

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { name: "En-tête" }),
    );
    expect(screen.getByText("Contenu")).toBeInTheDocument();
  });
});
