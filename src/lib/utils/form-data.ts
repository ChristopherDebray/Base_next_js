import { z } from "zod";

/** Champs d'un formulaire : une chaîne, ou une liste si le nom est répété. */
export function readFormData(formData: FormData) {
  return Object.fromEntries(
    [...new Set(formData.keys())].map((key) => {
      const values = formData.getAll(key);
      return [key, values.length > 1 ? values : values[0]];
    }),
  );
}

/** Une case cochée envoie `"on"`, une case décochée n'envoie rien. */
export const checkboxField = z
  .literal("on")
  .optional()
  .transform((value) => value === "on");
