import { z } from "zod";

/**
 * Runtime-validated client environment.
 *
 * Vite only exposes variables prefixed with VITE_, and everything here is
 * bundled into the client. Nothing secret belongs in this file.
 */
const schema = z.object({
  VITE_APP_NAME: z.string().min(1).default("React Vite Template"),
  VITE_API_URL: z.url().default("http://localhost:3000"),
  VITE_SENTRY_DSN: z.url().optional(),
});

const parsed = schema.safeParse(import.meta.env);

if (!parsed.success) {
  // Fail fast and loudly rather than shipping a half-configured app.
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(parsed.error)}\n` +
      `Check your .env.local against .env.example.`,
  );
}

export const env = parsed.data;
