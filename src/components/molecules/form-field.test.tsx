import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Input } from "@/components/atoms";

import { FormField } from "./form-field";

describe("FormField", () => {
  it("relie le label et l'aide au contrôle", () => {
    render(
      <FormField label="Nom" hint="Tel qu'affiché">
        {(controlProps) => <Input {...controlProps} />}
      </FormField>,
    );

    const input = screen.getByRole("textbox", { name: "Nom" });
    expect(input).toHaveAccessibleDescription("Tel qu'affiché");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("marque le contrôle invalide et décrit l'erreur", () => {
    render(
      <FormField label="Nom" error="Champ obligatoire">
        {(controlProps) => <Input {...controlProps} />}
      </FormField>,
    );

    const input = screen.getByRole("textbox", { name: "Nom" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Champ obligatoire");
  });
});
