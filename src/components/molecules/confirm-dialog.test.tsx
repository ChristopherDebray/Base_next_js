import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import { ConfirmDialog } from "./confirm-dialog";

function renderDialog(overrides: { open?: boolean } = {}) {
  const onConfirm = vi.fn();
  const onOpenChange = vi.fn();
  renderWithIntl(
    <ConfirmDialog
      open={overrides.open ?? true}
      onOpenChange={onOpenChange}
      title="Supprimer ?"
      description="Irréversible"
      onConfirm={onConfirm}
    />,
  );
  return { onConfirm, onOpenChange };
}

describe("ConfirmDialog", () => {
  it("affiche titre et description quand il est ouvert", () => {
    renderDialog();
    expect(
      screen.getByRole("alertdialog", { name: "Supprimer ?" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Irréversible")).toBeInTheDocument();
  });

  it("n'affiche rien quand il est fermé", () => {
    renderDialog({ open: false });
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("appelle onConfirm au clic sur Confirmer", async () => {
    const { onConfirm } = renderDialog();

    await userEvent.click(screen.getByRole("button", { name: "Confirmer" }));

    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("demande la fermeture au clic sur Annuler sans confirmer", async () => {
    const { onConfirm, onOpenChange } = renderDialog();

    await userEvent.click(screen.getByRole("button", { name: "Annuler" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("demande la fermeture quand le navigateur ferme la modal (Escape)", () => {
    const { onOpenChange } = renderDialog();

    fireEvent(screen.getByRole("alertdialog"), new Event("close"));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("ne se ferme pas au clic sur le fond", () => {
    const { onOpenChange } = renderDialog();

    fireEvent.click(screen.getByRole("alertdialog"));

    expect(onOpenChange).not.toHaveBeenCalled();
  });
});
