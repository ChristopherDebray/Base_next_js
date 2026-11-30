import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import ErrorPage from "../error";
import Loading from "../loading";
import { NotFoundContent } from "../not-found-content";

describe("pages d'état", () => {
  it("la page d'erreur relance le rendu au clic sur Réessayer", async () => {
    const reset = vi.fn();
    renderWithIntl(<ErrorPage reset={reset} />);

    await userEvent.click(screen.getByRole("button", { name: "Réessayer" }));

    expect(reset).toHaveBeenCalledOnce();
  });

  it("la page de chargement annonce le chargement", () => {
    renderWithIntl(<Loading />);

    expect(screen.getByRole("status")).toHaveTextContent("Chargement…");
  });

  it("la page introuvable propose de revenir à l'accueil", () => {
    renderWithIntl(<NotFoundContent />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Page introuvable" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Retour à l'accueil" }),
    ).toHaveAttribute("href", "/");
  });
});
