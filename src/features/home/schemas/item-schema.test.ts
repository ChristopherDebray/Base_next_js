import { describe, expect, it } from "vitest";

import { itemSchema } from "./item-schema";

describe("itemSchema", () => {
  it("accepte un élément valide avec description nulle", () => {
    const result = itemSchema.safeParse({
      id: "1",
      name: "Alpha",
      description: null,
      status: "active",
    });
    expect(result.success).toBe(true);
  });

  it("rejette un statut inconnu", () => {
    const result = itemSchema.safeParse({
      id: "1",
      name: "Alpha",
      description: null,
      status: "deleted",
    });
    expect(result.success).toBe(false);
  });

  it("rejette un nom vide", () => {
    const result = itemSchema.safeParse({
      id: "1",
      name: "",
      description: null,
      status: "active",
    });
    expect(result.success).toBe(false);
  });
});
