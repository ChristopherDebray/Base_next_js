import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "./button";

describe("Button", () => {
  it("déclenche onClick au clic", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Valider</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Valider" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("ne déclenche pas onClick quand il est désactivé", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Valider
      </Button>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Valider" }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it("place l'icône de gauche avant le libellé et celle de droite après", () => {
    render(
      <Button
        iconLeft={<svg data-testid="left" />}
        iconRight={<svg data-testid="right" />}
      >
        Valider
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Valider" });
    const [first, , last] = Array.from(button.childNodes);

    expect(first).toBe(screen.getByTestId("left"));
    expect(last).toBe(screen.getByTestId("right"));
  });

  it("n'affiche aucune icône par défaut", () => {
    render(<Button>Valider</Button>);
    expect(screen.getByRole("button").children).toHaveLength(0);
  });
});
