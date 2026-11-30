import { describe, expect, it } from "vitest";

import {
  sortColumnSchema,
  sortDirectionSchema,
  statusFilterSchema,
} from "./items-filters";

describe("items filters", () => {
  it("retombe sur la colonne name pour une colonne de tri inconnue", () => {
    expect(sortColumnSchema.parse("hack")).toBe("name");
    expect(sortColumnSchema.parse("status")).toBe("status");
  });

  it("retombe sur asc pour une direction inconnue", () => {
    expect(sortDirectionSchema.parse("sideways")).toBe("asc");
    expect(sortDirectionSchema.parse("desc")).toBe("desc");
  });

  it("retombe sur aucun filtre pour un statut inconnu", () => {
    expect(statusFilterSchema.parse("deleted")).toBe("");
    expect(statusFilterSchema.parse("archived")).toBe("archived");
    expect(statusFilterSchema.parse("")).toBe("");
  });
});
