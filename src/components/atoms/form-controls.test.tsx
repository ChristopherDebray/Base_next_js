import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Checkbox } from "./checkbox";
import { Label } from "./label";
import { Radio } from "./radio";
import { Select } from "./select";
import { Switch } from "./switch";
import { Textarea } from "./textarea";

describe("contrôles de formulaire", () => {
  it("Label donne son nom au contrôle associé", () => {
    render(
      <>
        <Label htmlFor="bio">Bio</Label>
        <Textarea id="bio" />
      </>,
    );

    expect(screen.getByRole("textbox", { name: "Bio" })).toBeInTheDocument();
  });

  it("Select permet de choisir une option", async () => {
    render(
      <Select aria-label="Pays">
        <option value="fr">France</option>
        <option value="be">Belgique</option>
      </Select>,
    );

    await userEvent.selectOptions(screen.getByRole("combobox"), "be");

    expect(screen.getByRole("combobox")).toHaveValue("be");
  });

  it("Checkbox se coche au clic", async () => {
    render(<Checkbox aria-label="Accepter" />);

    await userEvent.click(screen.getByRole("checkbox"));

    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("Radio est sélectionnable", async () => {
    render(<Radio aria-label="Mensuel" name="plan" value="monthly" />);

    await userEvent.click(screen.getByRole("radio"));

    expect(screen.getByRole("radio")).toBeChecked();
  });

  it("Switch s'expose comme interrupteur et bascule au clavier", async () => {
    render(<Switch aria-label="Notifications" />);

    await userEvent.tab();
    await userEvent.keyboard(" ");

    expect(screen.getByRole("switch", { name: "Notifications" })).toBeChecked();
  });
});
