import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SearchInput } from "./search-input";

describe("SearchInput", () => {
  it("expose un champ de recherche accessible", () => {
    render(<SearchInput aria-label="Rechercher" />);
    expect(
      screen.getByRole("searchbox", { name: "Rechercher" }),
    ).toBeInTheDocument();
  });

  it("remonte la saisie via onChange", async () => {
    const onChange = vi.fn();
    render(<SearchInput aria-label="Rechercher" onChange={onChange} />);

    await userEvent.type(screen.getByRole("searchbox"), "a");

    expect(onChange).toHaveBeenCalledOnce();
  });
});
