import { describe, expect, it } from "vitest";

import { serverEnvSchema } from "./server-env-schema";

describe("serverEnvSchema", () => {
  it("accepte un secret absent car il est optionnel", () => {
    expect(serverEnvSchema.safeParse({}).success).toBe(true);
  });

  it("rejette un secret vide", () => {
    expect(serverEnvSchema.safeParse({ API_SECRET: "" }).success).toBe(false);
  });
});
