import { describe, expect, it } from "vitest";

import { GET } from "../health/route";

describe("GET /health", () => {
  it("répond ok", async () => {
    const response = GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ status: "ok" });
  });
});
