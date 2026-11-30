import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithIntl } from "@/test/render-with-intl";

import { ToastProvider, type ToastTone, useToast } from "./toast";

function Trigger({ tone }: { tone?: ToastTone }) {
  const { toast } = useToast();
  return (
    <button type="button" onClick={() => toast({ message: "Fait", tone })}>
      Notifier
    </button>
  );
}

function notify(tone?: ToastTone) {
  renderWithIntl(
    <ToastProvider>
      <Trigger tone={tone} />
    </ToastProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Notifier" }));
}

const elapse = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

describe("ToastProvider", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("annonce le message dans une région live", () => {
    notify();

    expect(
      screen.getByRole("region", { name: "Notifications" }),
    ).toHaveAttribute("aria-live", "polite");
    expect(screen.getByText("Fait")).toBeInTheDocument();
  });

  it("ferme automatiquement un succès après 5 secondes", () => {
    notify("success");

    elapse(5000);

    expect(screen.queryByText("Fait")).not.toBeInTheDocument();
  });

  it("garde une erreur affichée jusqu'à sa fermeture manuelle", () => {
    notify("danger");

    elapse(60000);
    expect(screen.getByText("Fait")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Fermer" }));

    expect(screen.queryByText("Fait")).not.toBeInTheDocument();
  });

  it("signale un usage hors du provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderWithIntl(<Trigger />)).toThrow("ToastProvider");
    vi.restoreAllMocks();
  });
});
