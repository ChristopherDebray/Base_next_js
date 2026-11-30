// Imports relatifs : ce fichier est aussi chargé par next.config.ts, sans alias.
import { z } from "zod";

import { parseEnv } from "./parse-env";

const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url(),
  NEXT_PUBLIC_API_URL: z.url(),
});

// Chaque variable est nommée : Next ne remplace que les accès littéraux côté client.
export const clientEnv = parseEnv(clientEnvSchema, {
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
