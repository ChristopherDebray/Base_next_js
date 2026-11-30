import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { Button, Checkbox, Input, Label } from "@/components/atoms";
import { FormField } from "@/components/molecules";
import { useValidationMessage } from "@/lib/hooks/use-validation-message";
import { useZodForm } from "@/lib/hooks/use-zod-form";
import { checkboxField } from "@/lib/utils/form-data";

import { renderWithIntl } from "./render-with-intl";

const schema = z.object({
  email: z.email("email"),
  newsletter: checkboxField,
});

function SubscribeForm({ onValid }: { onValid: (data: unknown) => void }) {
  const { errors, handleSubmit } = useZodForm(schema, onValid);
  const message = useValidationMessage();

  return (
    <form noValidate onSubmit={handleSubmit}>
      <FormField label="Email" error={message(errors.email)}>
        {(controlProps) => <Input {...controlProps} name="email" />}
      </FormField>
      <Checkbox id="newsletter" name="newsletter" />
      <Label htmlFor="newsletter">Newsletter</Label>
      <Button type="submit">Envoyer</Button>
    </form>
  );
}

describe("formulaire complet", () => {
  it("affiche l'erreur traduite et place le focus sur le champ fautif", async () => {
    const onValid = vi.fn();
    renderWithIntl(<SubscribeForm onValid={onValid} />);

    await userEvent.click(screen.getByRole("button", { name: "Envoyer" }));

    const email = screen.getByRole("textbox", { name: "Email" });
    expect(email).toHaveAccessibleDescription(
      "Saisissez une adresse e-mail valide.",
    );
    expect(email).toHaveFocus();
    expect(onValid).not.toHaveBeenCalled();
  });

  it("transmet les données typées quand tout est valide", async () => {
    const onValid = vi.fn();
    renderWithIntl(<SubscribeForm onValid={onValid} />);

    await userEvent.type(screen.getByRole("textbox"), "ada@example.com");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: "Envoyer" }));

    expect(onValid).toHaveBeenCalledWith({
      email: "ada@example.com",
      newsletter: true,
    });
  });
});
