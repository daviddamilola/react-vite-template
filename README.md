# React + Vite template

A React single-page app set up the way a real project needs it: typed routing,
server-state caching, environment variables validated at startup, a test that
runs in CI, and deployment configs for several free hosts.

Click **Use this template** on GitHub, or:

```bash
gh repo create my-app --template daviddamilola/react-vite-template --private --clone
```

## Stack

| Concern      | Choice                                              |
| ------------ | --------------------------------------------------- |
| Build        | Vite 8                                              |
| UI           | React 19                                            |
| Routing      | React Router 8 (declarative, `createBrowserRouter`) |
| Server state | TanStack Query 5                                    |
| Styling      | Tailwind CSS 4                                      |
| Validation   | Zod 4                                               |
| Tests        | Vitest 5 + Testing Library                          |
| Lint         | oxlint                                              |
| Formatting   | Prettier                                            |
| Runtime      | Node 24 LTS                                         |

## Getting started

```bash
yarn install
cp .env.example .env.local
yarn dev
```

The app runs at http://localhost:5173.

## Scripts

| Script               | What it does                                  |
| -------------------- | --------------------------------------------- |
| `yarn dev`           | Dev server with HMR                           |
| `yarn build`         | Typecheck, then production build into `dist/` |
| `yarn preview`       | Serve the built `dist/` locally               |
| `yarn typecheck`     | `tsc -b`, no emit                             |
| `yarn lint`          | oxlint                                        |
| `yarn lint:fix`      | oxlint with autofix                           |
| `yarn format`        | Prettier write                                |
| `yarn test`          | Vitest once                                   |
| `yarn test:watch`    | Vitest in watch mode                          |
| `yarn test:coverage` | Vitest with a coverage report                 |

## Layout

```
src/
  app/
    app.tsx         providers (TanStack Query) + router mount
    router.tsx      route table — register new routes here
  routes/           one file per route, plus 404 and route-level error UI
  lib/
    env.ts          Zod-validated import.meta.env — add new vars here
    api-client.ts   typed fetch wrapper; responses are schema-checked
    query-client.ts TanStack Query defaults (retry policy, stale time)
  styles/global.css Tailwind entry and base layer
  test/setup.ts     Testing Library setup, runs before each test file
```

## Environment variables

Vite only exposes variables prefixed `VITE_`, and **everything with that prefix
is bundled into the client**. Never put a secret in `.env.local`; anything the
browser needs is public by definition.

`src/lib/env.ts` parses the environment with Zod at module load. A missing or
malformed value throws immediately with a readable message instead of surfacing
as `undefined` somewhere in a component. Add new variables to that schema and to
`.env.example` in the same change.

## Deploying

Configs for Vercel, Netlify, Cloudflare Pages, Render and Railway are committed.
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the per-host steps and what each
free tier actually includes.

The short version: this builds to static files, so any static host works. Point
it at `yarn build` with an output directory of `dist`, and make sure unmatched
paths fall back to `index.html` — client-side routing breaks without that.

## CI

`.github/workflows/ci.yml` runs typecheck, lint, test and build on every push to
`main` and every pull request. Dependabot opens grouped dependency PRs weekly.

## License

MIT — see [LICENSE](LICENSE).
