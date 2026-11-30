import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/organisms";
import { renderWithIntl } from "@/test/render-with-intl";

import { HomePage } from "./home-page";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const bodyRows = () => screen.getAllByRole("row").slice(1);

const renderPage = () =>
  renderWithIntl(
    <ToastProvider>
      <HomePage />
    </ToastProvider>,
  );

describe("HomePage", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/");
  });

  it("affiche le titre et la première page d'éléments", () => {
    renderPage();

    expect(
      screen.getByRole("heading", { level: 1, name: "Base Next.js" }),
    ).toBeInTheDocument();
    expect(bodyRows()).toHaveLength(5);
  });

  it("filtre la liste selon la recherche et la conserve dans l'URL", async () => {
    renderPage();

    await userEvent.type(
      screen.getByRole("searchbox", { name: "Rechercher un élément" }),
      "baleine",
    );

    await waitFor(() => expect(bodyRows()).toHaveLength(1));
    expect(window.location.search).toContain("q=baleine");
  });

  it("affiche le message vide quand rien ne correspond", async () => {
    renderPage();

    await userEvent.type(screen.getByRole("searchbox"), "zzz");

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Aucun élément ne correspond à la recherche.",
    );
  });

  it("filtre par statut", async () => {
    renderPage();

    await userEvent.click(screen.getByRole("button", { name: "Archivé" }));

    expect(bodyRows()).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Archivé" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("inverse le tri au clic sur l'en-tête Nom", async () => {
    renderPage();
    expect(bodyRows()[0]).toHaveTextContent("Baleine");

    await userEvent.click(screen.getByRole("button", { name: "Nom" }));

    expect(bodyRows()[0]).toHaveTextContent("Koala");
  });

  it("supprime un élément après confirmation", async () => {
    renderPage();

    await userEvent.click(
      within(bodyRows()[0] as HTMLElement).getByRole("button", {
        name: "Supprimer",
      }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Confirmer" }));

    expect(screen.queryByText("Baleine")).not.toBeInTheDocument();
    expect(screen.getByText("« Baleine » a été supprimé.")).toBeInTheDocument();
  });

  it("change de page et la conserve dans l'URL", async () => {
    renderPage();

    await userEvent.click(screen.getByRole("button", { name: "Suivant" }));

    expect(bodyRows()).toHaveLength(2);
    expect(window.location.search).toContain("page=2");
  });

  it("conserve l'élément quand la suppression est annulée", async () => {
    renderPage();

    await userEvent.click(
      within(bodyRows()[0] as HTMLElement).getByRole("button", {
        name: "Supprimer",
      }),
    );
    await userEvent.click(screen.getByRole("button", { name: "Annuler" }));

    expect(bodyRows()).toHaveLength(5);
    expect(screen.getByText("Baleine")).toBeInTheDocument();
  });
});
