import { describe, expect, it } from "vitest";

import { checkboxField, readFormData } from "./form-data";

describe("readFormData", () => {
  it("retourne une chaîne par champ et une liste pour les champs répétés", () => {
    const formData = new FormData();
    formData.append("name", "Ada");
    formData.append("tags", "a");
    formData.append("tags", "b");

    expect(readFormData(formData)).toEqual({ name: "Ada", tags: ["a", "b"] });
  });
});

describe("checkboxField", () => {
  it.each([
    ["on", true],
    [undefined, false],
  ])("convertit %s en %s", (raw, expected) => {
    expect(checkboxField.parse(raw)).toBe(expected);
  });
});
