import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PLACEHOLDER } from "@/lib/utils/placeholder";

import { Placeholder, ValueOrPlaceholder } from "./placeholder";

describe("Placeholder", () => {
  it("affiche le tiret", () => {
    render(<Placeholder />);
    expect(screen.getByText(PLACEHOLDER)).toBeInTheDocument();
  });
});

describe("ValueOrPlaceholder", () => {
  it("affiche la valeur quand elle est définie", () => {
    render(<ValueOrPlaceholder value="abc" />);
    expect(screen.getByText("abc")).toBeInTheDocument();
  });

  it("affiche les enfants à la place de la valeur quand ils sont fournis", () => {
    render(
      <ValueOrPlaceholder value="abc">
        <code>enfant</code>
      </ValueOrPlaceholder>,
    );
    expect(screen.getByText("enfant")).toBeInTheDocument();
    expect(screen.queryByText("abc")).not.toBeInTheDocument();
  });

  it.each([null, undefined, ""])(
    "affiche le placeholder pour la valeur %s",
    (value) => {
      render(<ValueOrPlaceholder value={value} />);
      expect(screen.getByText(PLACEHOLDER)).toBeInTheDocument();
    },
  );

  it("considère 0 comme une valeur renseignée", () => {
    render(<ValueOrPlaceholder value={0} />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
