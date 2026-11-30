import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { PLACEHOLDER } from "@/lib/utils/placeholder";
import { renderWithIntl } from "@/test/render-with-intl";

import type { Item } from "../schemas/item-schema";
import { ItemsTable } from "./items-table";

const items: Item[] = [
  { id: "1", name: "Alpha", description: "Première", status: "active" },
  { id: "2", name: "Beta", description: null, status: "archived" },
];

function renderTable(overrides: { items?: Item[] } = {}) {
  const onSort = vi.fn();
  const onDelete = vi.fn();
  renderWithIntl(
    <ItemsTable
      items={overrides.items ?? items}
      sortColumn="name"
      direction="asc"
      onSort={onSort}
      onDelete={onDelete}
    />,
  );
  return { onSort, onDelete };
}

describe("ItemsTable", () => {
  it("affiche une ligne par élément avec son statut traduit", () => {
    renderTable();

    const alphaRow = screen.getByRole("row", { name: /Alpha/ });
    expect(within(alphaRow).getByText("Actif")).toBeInTheDocument();
    expect(
      within(screen.getByRole("row", { name: /Beta/ })).getByText("Archivé"),
    ).toBeInTheDocument();
  });

  it("affiche le placeholder quand la description est nulle", () => {
    renderTable();
    expect(
      within(screen.getByRole("row", { name: /Beta/ })).getByText(PLACEHOLDER),
    ).toBeInTheDocument();
  });

  it("affiche le message vide quand il n'y a aucun élément", () => {
    renderTable({ items: [] });
    expect(screen.getByRole("status")).toHaveTextContent(
      "Aucun élément ne correspond à la recherche.",
    );
  });

  it("demande le tri au clic sur un en-tête triable", async () => {
    const { onSort } = renderTable();

    await userEvent.click(screen.getByRole("button", { name: "Statut" }));

    expect(onSort).toHaveBeenCalledWith("status");
  });

  it("demande la suppression de l'élément de la ligne", async () => {
    const { onDelete } = renderTable();

    await userEvent.click(
      within(screen.getByRole("row", { name: /Beta/ })).getByRole("button", {
        name: "Supprimer",
      }),
    );

    expect(onDelete).toHaveBeenCalledWith(items[1]);
  });
});
