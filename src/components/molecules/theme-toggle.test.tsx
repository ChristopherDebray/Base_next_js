import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import { ThemeToggle } from "./theme-toggle";

describe("ThemeToggle", () => {
  beforeEach(() => document.documentElement.classList.remove("dark"));

  it("bascule le thème sombre et reflète son état", async () => {
    renderWithIntl(<ThemeToggle />);
    const toggle = screen.getByRole("button", { name: "Thème sombre" });
    expect(toggle).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(toggle);

    expect(document.documentElement).toHaveClass("dark");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
  });
});
