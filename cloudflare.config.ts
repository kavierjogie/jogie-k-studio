import { bindings, defineConfig, defineWorker } from "cf/config";

// Secrets for the enquiry form (TURNSTILE_SECRET_KEY, RESEND_API_KEY,
// CONTACT_TO_EMAIL, optional RESEND_FROM) are added in the Cloudflare
// dashboard: Worker → Settings → Variables and Secrets. They are declared
// here only for local development (read from .dev.vars), so the very first
// deploy from the dashboard works before any secrets exist.
const devSecrets = {
  TURNSTILE_SECRET_KEY: bindings.secret(),
  RESEND_API_KEY: bindings.secret(),
  CONTACT_TO_EMAIL: bindings.secret(),
};

export default defineConfig(({ mode }) => ({
  worker: defineWorker({
    name: "jogiek-studio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-30",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    observability: { enabled: true },
    env: {
      ASSETS: bindings.assets(),
      ...(mode === "development" ? devSecrets : {}),
    },
  }),
}));
