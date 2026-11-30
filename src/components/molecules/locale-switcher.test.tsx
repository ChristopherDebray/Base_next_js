import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import { LocaleSwitcher } from "./locale-switcher";

describe("LocaleSwitcher", () => {
  it("affiche la langue courante et demande le changement", async () => {
    const onChange = vi.fn().mockResolvedValue(undefined);
    renderWithIntl(<LocaleSwitcher onChange={onChange} />);
    const select = screen.getByRole("combobox", { name: "Langue" });
    expect(select).toHaveValue("fr");

    await userEvent.selectOptions(select, "en");

    expect(onChange).toHaveBeenCalledWith("en");
  });
});
