import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import { Spinner } from "./spinner";

describe("Spinner", () => {
  it("annonce le chargement aux lecteurs d'écran", () => {
    renderWithIntl(<Spinner />);

    expect(screen.getByRole("status")).toHaveTextContent("Chargement…");
  });

  it("accepte un libellé spécifique", () => {
    renderWithIntl(<Spinner label="Envoi en cours" />);

    expect(screen.getByRole("status")).toHaveTextContent("Envoi en cours");
  });
});
