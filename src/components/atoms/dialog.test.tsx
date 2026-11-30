import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Dialog } from "./dialog";

function renderDialog(props: {
  open?: boolean;
  role?: "dialog" | "alertdialog";
  onOpenChange?: (open: boolean) => void;
}) {
  const onOpenChange = props.onOpenChange ?? vi.fn();
  render(
    <Dialog
      open={props.open ?? true}
      role={props.role}
      onOpenChange={onOpenChange}
      aria-label="Ma modal"
    >
      <p>Contenu</p>
    </Dialog>,
  );
  return { onOpenChange };
}

describe("Dialog", () => {
  it("affiche son contenu comme modal quand il est ouvert", () => {
    renderDialog({});

    expect(screen.getByRole("dialog", { name: "Ma modal" })).toBeVisible();
    expect(screen.getByText("Contenu")).toBeInTheDocument();
  });

  it("ne monte pas son contenu quand il est fermé", () => {
    renderDialog({ open: false });

    expect(screen.queryByText("Contenu")).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("utilise le rôle alertdialog quand il est demandé", () => {
    renderDialog({ role: "alertdialog" });
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("demande la fermeture quand le navigateur ferme la modal (Escape)", () => {
    const { onOpenChange } = renderDialog({});

    fireEvent(screen.getByRole("dialog"), new Event("close"));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("demande la fermeture au clic sur le fond", () => {
    const { onOpenChange } = renderDialog({});

    fireEvent.click(screen.getByRole("dialog"));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("ne se ferme pas au clic sur le fond pour un alertdialog", () => {
    const { onOpenChange } = renderDialog({ role: "alertdialog" });

    fireEvent.click(screen.getByRole("alertdialog"));

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("ne se ferme pas au clic dans son contenu", () => {
    const { onOpenChange } = renderDialog({});

    fireEvent.click(screen.getByText("Contenu"));

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("se ferme côté navigateur quand open repasse à false", () => {
    const { rerender } = render(
      <Dialog open onOpenChange={vi.fn()} aria-label="Ma modal">
        <p>Contenu</p>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("open");

    rerender(
      <Dialog open={false} onOpenChange={vi.fn()} aria-label="Ma modal">
        <p>Contenu</p>
      </Dialog>,
    );

    expect(dialog).not.toHaveAttribute("open");
  });
});
