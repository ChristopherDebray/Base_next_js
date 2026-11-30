import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Input } from "./input";

describe("Input", () => {
  it("remonte la saisie via onChange", async () => {
    const onChange = vi.fn();
    render(<Input aria-label="nom" onChange={onChange} />);

    await userEvent.type(screen.getByLabelText("nom"), "ab");

    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("est de type text par défaut", () => {
    render(<Input aria-label="nom" />);
    expect(screen.getByLabelText("nom")).toHaveAttribute("type", "text");
  });
});
