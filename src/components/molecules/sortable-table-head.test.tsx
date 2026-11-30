import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SortableTableHead } from "./sortable-table-head";

function renderHead(props: {
  sortedColumn: "name" | "status";
  direction: "asc" | "desc";
  onSort?: (column: "name" | "status") => void;
}) {
  const onSort = props.onSort ?? vi.fn();
  render(
    <table>
      <thead>
        <tr>
          <SortableTableHead
            column="name"
            label="Nom"
            sortedColumn={props.sortedColumn}
            direction={props.direction}
            onSort={onSort}
          />
        </tr>
      </thead>
    </table>,
  );
  return { onSort };
}

describe("SortableTableHead", () => {
  it("annonce aria-sort none quand la colonne n'est pas triée", () => {
    renderHead({ sortedColumn: "status", direction: "asc" });
    expect(screen.getByRole("columnheader")).toHaveAttribute(
      "aria-sort",
      "none",
    );
  });

  it("annonce ascending quand la colonne est triée par ordre croissant", () => {
    renderHead({ sortedColumn: "name", direction: "asc" });
    expect(screen.getByRole("columnheader")).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
  });

  it("annonce descending quand la colonne est triée par ordre décroissant", () => {
    renderHead({ sortedColumn: "name", direction: "desc" });
    expect(screen.getByRole("columnheader")).toHaveAttribute(
      "aria-sort",
      "descending",
    );
  });

  it("demande le tri de sa colonne au clic", async () => {
    const { onSort } = renderHead({ sortedColumn: "status", direction: "asc" });

    await userEvent.click(screen.getByRole("button", { name: "Nom" }));

    expect(onSort).toHaveBeenCalledWith("name");
  });
});
