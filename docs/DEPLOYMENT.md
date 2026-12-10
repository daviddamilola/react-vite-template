# Deploying

This app builds to static files in `dist/`. Any static host will serve it, as
long as unmatched paths fall back to `index.html` — without that rule, a direct
visit to `/about` returns 404 and client-side routing appears broken.

Every config below is already committed. Pick one host and delete the rest.

## A note on "free"

Free tiers move around, so treat the numbers below as a starting point and check
the host's current pricing page before you rely on them.

| Host             | Genuinely free?   | Catch                                                                                                           |
| ---------------- | ----------------- | --------------------------------------------------------------------------------------------------------------- |
| Cloudflare Pages | Yes               | Unlimited bandwidth and requests for static assets; 500 builds/month                                            |
| Netlify          | Yes               | 100 GB bandwidth and 300 build minutes/month                                                                    |
| Vercel           | Yes, Hobby        | **Non-commercial use only.** A revenue-generating site needs a paid plan                                        |
| Render           | Yes, static sites | Static sites are free; free _web services_ idle out after ~15 minutes                                           |
| Railway          | **No**            | No ongoing free tier. New accounts get a one-time trial credit (around $5), then Hobby starts at about $5/month |

For a free static SPA, Cloudflare Pages and Netlify are the least
constrained. Railway is included here because it was asked for, and because it
is the right answer the moment this app grows a backend container — but it is
not a free host.

## Vercel

Zero config beyond what is committed in `vercel.json`.

```bash
yarn dlx vercel        # or: npx vercel
```

Or connect the repo at vercel.com and it will detect Vite. Set any `VITE_*`
variables under Project Settings → Environment Variables. Because Vite inlines
them at build time, **changing one requires a redeploy**, not just a restart.

## Netlify

`netlify.toml` sets the build command, publish directory, Node version, SPA
fallback and security headers.

```bash
yarn dlx netlify-cli deploy --build --prod
```

Or connect the repo at netlify.com; no settings needed in the dashboard.

## Cloudflare Pages

Connect the repo at dash.cloudflare.com → Workers & Pages → Create → Pages, then:

- Build command: `yarn build`
- Output directory: `dist`
- Node version: set `NODE_VERSION=24` as an environment variable

`public/_redirects` provides the SPA fallback.

## Render

`render.yaml` defines a static site. Create a new Blueprint at
dashboard.render.com and point it at this repo; Render reads the file. Pull
request previews are enabled in that config.

## Railway

`railway.json` builds the committed `Dockerfile` — a multi-stage build that
compiles the app with Node 24 and serves `dist/` through nginx on `$PORT`, with
a `/healthz` endpoint for Railway's healthcheck.

```bash
yarn dlx @railway/cli up
```

Set `VITE_*` values as **build arguments**, not runtime variables. Vite bakes
them into the bundle during `yarn build`, so a runtime variable arrives too late
to have any effect. The `Dockerfile` declares them as `ARG`s for this reason.

## Docker anywhere else

```bash
docker build -t my-app --build-arg VITE_API_URL=https://api.example.com .
docker run -p 8080:8080 my-app
```

The image serves on `$PORT`, defaulting to 8080, which suits Fly.io, Cloud Run
and similar container hosts.
