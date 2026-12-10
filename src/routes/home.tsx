export function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Ready to build</h1>
      <p className="text-neutral-600 dark:text-neutral-400">
        A React single-page app with routing, server-state caching, validated environment variables
        and a typed API client already wired up.
      </p>
      <ul className="list-inside list-disc space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
        <li>
          Routes live in <code className="font-mono">src/routes</code>, registered in{" "}
          <code className="font-mono">src/app/router.tsx</code>.
        </li>
        <li>
          Call your backend through <code className="font-mono">apiRequest</code> in{" "}
          <code className="font-mono">src/lib/api-client.ts</code>.
        </li>
        <li>
          Add environment variables to <code className="font-mono">src/lib/env.ts</code> so a
          missing value fails at startup, not in production.
        </li>
      </ul>
    </section>
  );
}
