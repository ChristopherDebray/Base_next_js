import { z } from "zod";

export const serverEnvSchema = z.object({
  /** Exemple de secret : à remplacer par ceux du projet. */
  API_SECRET: z.string().min(1).optional(),
});
