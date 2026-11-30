import { describe, expect, it } from "vitest";

import { cn } from "./cn";

describe("cn", () => {
  it("fusionne les classes conditionnelles en ignorant les valeurs falsy", () => {
    expect(cn("a", false && "b", undefined, "c")).toBe("a c");
  });

  it("résout les conflits Tailwind en gardant la dernière classe", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});
