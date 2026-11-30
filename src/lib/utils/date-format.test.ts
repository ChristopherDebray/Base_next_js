import { describe, expect, it } from "vitest";

import { ensureUtc, formatDate, formatDateOnly } from "./date-format";
import { PLACEHOLDER } from "./placeholder";

describe("ensureUtc", () => {
  it("ajoute Z à une date naïve", () => {
    expect(ensureUtc("2026-01-15T10:00:00")).toBe("2026-01-15T10:00:00Z");
  });

  it("laisse intacte une date déjà en UTC", () => {
    expect(ensureUtc("2026-01-15T10:00:00Z")).toBe("2026-01-15T10:00:00Z");
  });

  it("laisse intacte une date avec offset", () => {
    expect(ensureUtc("2026-01-15T10:00:00+02:00")).toBe(
      "2026-01-15T10:00:00+02:00",
    );
    expect(ensureUtc("2026-01-15T10:00:00-05:00")).toBe(
      "2026-01-15T10:00:00-05:00",
    );
  });

  it("ne confond pas les tirets de la date avec un offset", () => {
    expect(ensureUtc("2026-01-15")).toBe("2026-01-15Z");
  });
});

describe("formatDate", () => {
  it("retourne le placeholder pour une date absente", () => {
    expect(formatDate(null)).toBe(PLACEHOLDER);
    expect(formatDate(undefined)).toBe(PLACEHOLDER);
  });

  it("formate une date naïve comme UTC", () => {
    expect(formatDate("2026-01-15T10:00:00", "en-GB")).toContain("2026");
  });
});

describe("formatDateOnly", () => {
  it("retourne le placeholder pour une date absente", () => {
    expect(formatDateOnly(null)).toBe(PLACEHOLDER);
  });

  it("formate jour/mois/année", () => {
    expect(formatDateOnly("2026-01-15T10:00:00Z", "fr-FR")).toBe("15/01/2026");
  });
});
