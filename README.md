# sabhya.ai

sabhya-1: a language model with exactly one parameter (me). A chat playground, a model card, evals and release notes, styled like an AI lab's launch page.

There is no model. I wrote the answers in [`site/brain.js`](site/brain.js) and the browser picks one by keyword overlap. The page says so. Link straight to an answer with `?q=`, for example `https://sabhya.ai/?q=what+is+pancakeslicer`.

Plain HTML, CSS and JavaScript. No build step, no framework.

## Develop

```bash
cd site
python3 -m http.server 8080
```

Open http://localhost:8080.

## Edit content

What the site says about me lives in [`site/data.js`](site/data.js) (the same content as sabhya.me's `src/data.ts`).

## Layout

| Path | What |
|---|---|
| `site/brain.js` | Every answer sabhya-1 can give, and the keyword matcher |
| `site/main.js` | Chat UI, fake token streaming, evals table, release notes |
| `site/data.js` | Profile, projects and the smaller "bench" list |
| `Dockerfile`, `nginx.conf` | Production image: nginx serving `site/` on port 8080, `/healthz` for health checks |

## Run the container

```bash
docker build -t sabhya.ai .
docker run --rm -p 8080:8080 sabhya.ai
```

## Deployment

Runs on Orchard (project sabhya.me, deployment `sabhya.ai`), auto-deploying `main`. Until the domain is connected it's served at https://sabhya.me/sabhya.ai/ ; nginx strips that prefix, and the page uses relative asset paths so it works at both places.

Visits are counted by the same private analytics as sabhya.me (`site/a.js` → stats.apps.sabhya.me), shown on one combined dashboard with a per-site filter. `?notrack=1` stops counting your own visits.
