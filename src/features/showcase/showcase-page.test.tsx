import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ToastProvider } from "@/components/organisms";
import { renderWithIntl } from "@/test/render-with-intl";

import { ShowcasePage } from "./showcase-page";

const renderPage = () =>
  renderWithIntl(
    <ToastProvider>
      <ShowcasePage />
    </ToastProvider>,
  );

const openTab = (name: string) =>
  userEvent.click(screen.getByRole("tab", { name }));

describe("ShowcasePage", () => {
  it("affiche le titre et l'onglet des bases", () => {
    renderPage();

    expect(
      screen.getByRole("heading", { level: 1, name: "Composants" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("tabpanel", { name: "Bases" })).toBeInTheDocument();
  });

  it("signale les champs invalides du formulaire", async () => {
    renderPage();
    await openTab("Formulaires");

    await userEvent.click(screen.getByRole("button", { name: "S'inscrire" }));

    expect(
      screen.getByRole("textbox", { name: "Nom" }),
    ).toHaveAccessibleDescription("Ce champ est obligatoire.");
  });

  it("confirme l'envoi d'un formulaire valide", async () => {
    renderPage();
    await openTab("Formulaires");

    await userEvent.type(screen.getByRole("textbox", { name: "Nom" }), "Ada");
    await userEvent.type(
      screen.getByRole("textbox", { name: "E-mail" }),
      "ada@example.com",
    );
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: "S'inscrire" }));

    expect(screen.getByText("Inscription de Ada reçue.")).toBeInTheDocument();
  });

  it("ouvre la modal puis la ferme", async () => {
    renderPage();
    await openTab("Retours");

    await userEvent.click(
      screen.getByRole("button", { name: "Ouvrir la modal" }),
    );
    const dialog = screen.getByRole("dialog");
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Fermer" }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("déclenche une notification", async () => {
    renderPage();
    await openTab("Retours");

    await userEvent.click(screen.getByRole("button", { name: "Succès" }));

    expect(screen.getByText("Action réussie.")).toBeInTheDocument();
  });

  it("trie et pagine le tableau", async () => {
    renderPage();
    await openTab("Données");
    const firstRow = () => screen.getAllByRole("row")[1];

    expect(firstRow()).toHaveTextContent("Ada");
    await userEvent.click(screen.getByRole("button", { name: "Nom" }));
    expect(firstRow()).toHaveTextContent("Linus");
    await userEvent.click(screen.getByRole("button", { name: "Suivant" }));

    expect(screen.getByText("Page 2 sur 2")).toBeInTheDocument();
  });
});
