import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import { ErrorState } from "./error-state";

describe("ErrorState", () => {
  it("affiche un message d'erreur générique en alerte", () => {
    renderWithIntl(<ErrorState />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Une erreur est survenue",
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("propose de réessayer quand une relance est possible", async () => {
    const onRetry = vi.fn();
    renderWithIntl(<ErrorState onRetry={onRetry} />);

    await userEvent.click(screen.getByRole("button", { name: "Réessayer" }));

    expect(onRetry).toHaveBeenCalledOnce();
  });
});
