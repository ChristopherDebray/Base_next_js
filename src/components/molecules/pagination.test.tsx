import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import { Pagination } from "./pagination";

describe("Pagination", () => {
  it("ne s'affiche pas quand il n'y a qu'une page", () => {
    renderWithIntl(
      <Pagination page={1} pageCount={1} onPageChange={vi.fn()} />,
    );

    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("demande la page suivante", async () => {
    const onPageChange = vi.fn();
    renderWithIntl(
      <Pagination page={1} pageCount={3} onPageChange={onPageChange} />,
    );

    expect(screen.getByText("Page 1 sur 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Précédent" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Suivant" }));

    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("demande la page précédente et bloque après la dernière", async () => {
    const onPageChange = vi.fn();
    renderWithIntl(
      <Pagination page={3} pageCount={3} onPageChange={onPageChange} />,
    );

    expect(screen.getByRole("button", { name: "Suivant" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Précédent" }));

    expect(onPageChange).toHaveBeenCalledWith(2);
  });
});
