import { describe, expect, it } from "vitest";
import { z } from "zod";

import { parseEnv } from "./parse-env";

const schema = z.object({ NEXT_PUBLIC_API_URL: z.url() });

describe("parseEnv", () => {
  it("retourne les variables quand elles sont valides", () => {
    const source = { NEXT_PUBLIC_API_URL: "http://localhost:8000" };

    expect(parseEnv(schema, source)).toEqual(source);
  });

  it("nomme la variable fautive quand elle est absente", () => {
    expect(() => parseEnv(schema, {})).toThrow("NEXT_PUBLIC_API_URL");
  });
});
