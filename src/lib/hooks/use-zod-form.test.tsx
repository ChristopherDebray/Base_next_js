import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { useZodForm } from "./use-zod-form";

const schema = z.object({ name: z.string().min(1, "required") });

function Harness({ onValid }: { onValid: () => Promise<void> }) {
  const { errors, isSubmitting, submitError, handleSubmit } = useZodForm(
    schema,
    onValid,
  );
  return (
    <form aria-label="test" onSubmit={handleSubmit}>
      <input aria-label="Nom" name="name" defaultValue="Ada" />
      <output>
        {JSON.stringify({
          errors,
          isSubmitting,
          failed: submitError !== null,
        })}
      </output>
    </form>
  );
}

const state = () => JSON.parse(screen.getByRole("status").textContent ?? "");

describe("useZodForm", () => {
  it("ignore une seconde soumission pendant l'envoi", async () => {
    let finish = () => {};
    const onValid = vi.fn(
      () => new Promise<void>((resolve) => (finish = resolve)),
    );
    render(<Harness onValid={onValid} />);

    fireEvent.submit(screen.getByRole("form"));
    fireEvent.submit(screen.getByRole("form"));

    expect(onValid).toHaveBeenCalledOnce();
    expect(state().isSubmitting).toBe(true);
    await act(async () => finish());
    expect(state().isSubmitting).toBe(false);
  });

  it("expose l'erreur quand l'envoi échoue", async () => {
    render(<Harness onValid={() => Promise.reject(new Error("boom"))} />);

    await act(async () => {
      fireEvent.submit(screen.getByRole("form"));
    });

    expect(state()).toMatchObject({ failed: true, isSubmitting: false });
  });

  it("remplace les erreurs de champ par celles de la dernière soumission", async () => {
    render(<Harness onValid={() => Promise.resolve()} />);
    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "" } });
    await act(async () => {
      fireEvent.submit(screen.getByRole("form"));
    });
    expect(state().errors).toEqual({ name: "required" });

    fireEvent.change(input, { target: { value: "Ada" } });
    await act(async () => {
      fireEvent.submit(screen.getByRole("form"));
    });
    expect(state().errors).toEqual({});
  });
});
