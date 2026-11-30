import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import { HomePage } from "./home-page";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const bodyRows = () => screen.getAllByRole("row").slice(1);

describe("HomePage", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/");
  });

  it("affiche le titre et tous les éléments de démonstration", () => {
    renderWithIntl(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Base Next.js" }),
    ).toBeInTheDocument();
    expect(bodyRows()).toHaveLength(3);
  });

  it("filtre la liste selon la recherche et la conserve dans l'URL", async () => {
    renderWithIntl(<HomePage />);

    await userEvent.type(
      screen.getByRole("searchbox", { name: "Rechercher un élément" }),
      "baleine",
    );

    await waitFor(() => expect(bodyRows()).toHaveLength(1));
    expect(window.location.search).toContain("q=baleine");
  });

  it("affiche le message vide quand rien ne correspond", async () => {
    renderWithIntl(<HomePage />);

    await userEvent.type(screen.getByRole("searchbox"), "zzz");

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Aucun élément ne correspond à la recherche.",
    );
  });

  it("filtre par statut", async () => {
    renderWithIntl(<HomePage />);

    await userEvent.click(screen.getByRole("button", { name: "Archivé" }));

    expect(bodyRows()).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Archivé" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("inverse le tri au clic sur l'en-tête Nom", async () => {
    renderWithIntl(<HomePage />);
    expect(bodyRows()[0]).toHaveTextContent("Baleine");

    await userEvent.click(screen.getByRole("button", { name: "Nom" }));

    expect(bodyRows()[0]).toHaveTextContent("Éléphant");
  });

  it("supprime un élément après confirmation", async () => {
    renderWithIntl(<HomePage />);

    await userEvent.click(
      within(bodyRows()[0] as HTMLElement).getByRole("button", {
        name: "Supprimer",
      }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Confirmer" }));

    expect(bodyRows()).toHaveLength(2);
  });

  it("conserve l'élément quand la suppression est annulée", async () => {
    renderWithIntl(<HomePage />);

    await userEvent.click(
      within(bodyRows()[0] as HTMLElement).getByRole("button", {
        name: "Supprimer",
      }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Annuler" }));

    expect(bodyRows()).toHaveLength(3);
  });
});
