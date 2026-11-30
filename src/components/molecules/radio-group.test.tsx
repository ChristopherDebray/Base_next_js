import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RadioGroup } from "./radio-group";

const options = [
  { value: "monthly", label: "Mensuel" },
  { value: "yearly", label: "Annuel" },
];

describe("RadioGroup", () => {
  it("nomme le groupe et coche la valeur par défaut", () => {
    render(
      <RadioGroup
        legend="Formule"
        name="plan"
        options={options}
        defaultValue="yearly"
      />,
    );

    expect(screen.getByRole("group", { name: "Formule" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Annuel" })).toBeChecked();
  });

  it("décrit le groupe avec l'erreur", () => {
    render(
      <RadioGroup
        legend="Formule"
        name="plan"
        options={options}
        error="Choisissez une formule"
      />,
    );

    expect(screen.getByRole("group")).toHaveAccessibleDescription(
      "Choisissez une formule",
    );
  });
});
