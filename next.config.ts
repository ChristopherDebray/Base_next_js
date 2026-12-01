// L'import valide les variables publiques : le build échoue s'il en manque une.
import "./src/lib/env/client-env";

import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { securityHeaders } from "./src/lib/config/security-headers";
import { parseEnv } from "./src/lib/env/parse-env";
import { serverEnvSchema } from "./src/lib/env/server-env-schema";

parseEnv(serverEnvSchema, process.env);

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // Sinon `next dev` génère un AGENTS.md qui fait lire la doc Next à chaque tâche.
  agentRules: false,
  headers: async () => [{ source: "/(.*)", headers: securityHeaders }],
};

export default withNextIntl(nextConfig);
