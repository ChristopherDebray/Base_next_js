import type { z } from "zod";

export function parseEnv<Env>(
  schema: z.ZodType<Env>,
  source: Record<string, string | undefined>,
): Env {
  const result = schema.safeParse(source);
  if (result.success) return result.data;

  const details = result.error.issues
    .map((issue) => `${issue.path.join(".")} : ${issue.message}`)
    .join("\n");
  throw new Error(`Variables d'environnement invalides :\n${details}`);
}
