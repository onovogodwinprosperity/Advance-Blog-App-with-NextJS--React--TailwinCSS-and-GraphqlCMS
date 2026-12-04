# Graph CMS Blog

A headless blog built with Next.js and a GraphQL CMS (GraphCMS / Hygraph). It shows featured and recent posts, categories, full article pages with authors, adjacent posts, and comments.

![Graph CMS blog homepage](docs/screenshot.png)

## Stack

- Next.js 16 (Pages Router, standalone output)
- React 19
- Tailwind CSS v4
- GraphQL content fetched from the CMS endpoint with ISR (60-second revalidation)

## How it behaves without CMS credentials

If the CMS environment variables are missing or the CMS is unreachable, the site still builds and serves: the homepage and sidebars show graceful empty states, and content appears automatically once a valid endpoint is configured.

## Environment variables

Copy `.env.example` to `.env.local` for local development and fill in your own values:

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GRAPHCMS_ENDPOINT` | Public GraphQL endpoint used to read posts, categories, and comments |
| `GRAPHCMS_TOKEN` | Server-only token used by `/api/comments` to create and publish comments. In Hygraph it needs Create and Publish permission on the Comment model. Never expose it to the browser |
| `GRAPHCMS_ENDPOINT` | Optional server-side override of the endpoint; when set it takes precedence for server rendering |
| `GRAPHCMS_MUTATION_ENDPOINT` | Optional non-CDN Hygraph endpoint for comment mutations; when unset the app derives it from the read endpoint by removing the `.cdn` host segment |

## Run locally

```bash
npm ci
npm run dev
```

Then open http://localhost:3000.

Production check:

```bash
npm run build
npm run start
```

Health endpoint: `GET /api/health` returns `{ "status": "ok" }`.

## Docker

```bash
docker build --build-arg NEXT_PUBLIC_GRAPHCMS_ENDPOINT=<your-endpoint> -t graphcms-blog .
docker run --rm -p 8080:8080 -e NEXT_PUBLIC_GRAPHCMS_ENDPOINT=<your-endpoint> -e GRAPHCMS_TOKEN=<your-token> graphcms-blog
```

The image uses Next.js standalone output, runs as a non-root user, and listens on port 8080. The public endpoint is passed as a build argument because `NEXT_PUBLIC_` values are embedded at build time; server rendering can also use the runtime `GRAPHCMS_ENDPOINT` value.

## Deploy to Google Cloud Run

Option A — Cloud Build (uses `cloudbuild.yaml` in this repo):

```bash
gcloud builds submit --config cloudbuild.yaml \
  --substitutions=_NEXT_PUBLIC_GRAPHCMS_ENDPOINT=<your-endpoint>
```

Store the comment token in Secret Manager as `graphcms-token` before deploying; the Cloud Build config mounts it as the `GRAPHCMS_TOKEN` secret.

Option B — manual deploy from a built image:

```bash
gcloud run deploy graphcms-blog \
  --image <your-image> \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars NEXT_PUBLIC_GRAPHCMS_ENDPOINT=<your-endpoint> \
  --set-secrets GRAPHCMS_TOKEN=graphcms-token:latest
```

## Project structure

- `pages/` — routes: home, `/post/[slug]`, `/category/[slug]`, `/api/comments`, `/api/health`
- `components/` — post cards, header, categories, comments, author, widgets
- `sections/` — featured posts row and adjacent posts
- `services/` — GraphQL data access with graceful fallbacks
- `styles/globals.css` — Tailwind v4 entry and the blue background theme
- `docs/screenshot.png` — UI design reference screenshot
