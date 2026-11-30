import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppHeader } from "./app-header";

describe("AppHeader", () => {
  it("affiche le nom de l'app en lien d'accueil et les actions", () => {
    render(
      <AppHeader title="Mon app" actions={<button type="button">Go</button>} />,
    );

    expect(screen.getByRole("link", { name: "Mon app" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("button", { name: "Go" })).toBeInTheDocument();
  });
});
