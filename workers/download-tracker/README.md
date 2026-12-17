# AZDecay download tracker

Worker name: `azdecay-download-tracker`.

This source is the landing and counted download. It is not deployed. Tests and a pull request do not deploy it, and they do not create a KV namespace. A deploy happens only after an explicit operator OK.

Expected route after that deploy: `https://azdecay-download-tracker.vibelock.workers.dev/`

That host returns HTTP 404 with Cloudflare error 1042 until a Worker is routed. Nothing in this repository claims the tracker is live.

`GET /download` and `GET /go` return `public/azdecay-0.1.0.tar.gz` with HTTP 200 (`Content-Type: application/gzip`, `Content-Disposition: attachment`). The archive is the repository tree at package.json version **0.1.0**. GitHub Releases has no asset. Do not invent another version. There is no redirect to GitHub.

The header image is the rose-star brand mark at `public/sigil.png`. It is a visual mark only.

## Count

KV binding `DOWNLOADS`. Create a new namespace titled `AZDECAY_DOWNLOADS` and replace the all-zero placeholder id in `wrangler.toml` before deploy. Do not reuse another product's namespace. The placeholder is not a real namespace. Deploy with that id fails closed. This repository does not provision KV.

Key layout: `azdecay|owner|repo|branch|fork`.

`GET /` counts a page view. `GET /download` counts a download. Totals on `GET /count` and `GET /stats` sum every branch and fork. `POST /event` records a fork or branch when the caller sends `{owner,repo,branch,fork}`. Forks are allowed.

Human/bot display uses strategy (b): `views_bot = views - views_human` and the same for downloads. Threshold 30. Pre-split remainder displays as bot. Counters are never reset, sampled, or inflated.

`/v1`, `/mcp`, and `/v1/mesh/*` do not increment. GET never enables mesh. FragGate stays the executable door: `/v1/fraggate/*` and `/v1/mesh/*` proxy to aziel-runtime. This Worker does not run `preview` and it does not mint a receipt.

`wrangler.toml` declares a service binding named `aziel-runtime`. Deploy needs that Worker to already exist in account `ac575a9b822bea2bed97d0ab73aed238`. This file does not create it. When the binding is absent at runtime, the proxy uses `AZIEL_RUNTIME_ORIGIN`.

## Local

```bash
cd workers/download-tracker
npm install
npx wrangler dev
```

Open the printed local URL. `GET /download` serves the archive from `public/`.

Rebuild the archive from the repository root:

```bash
node workers/download-tracker/scripts/pack-archive.mjs
```

Author: Aziel Eliab. Public identity is Aziel Eliab only. Apache-2.0. Forks always allowed.

The archive's `preview` flags `verification_due` or `too_few_copies` from caller-supplied numbers. That result is advisory. It does not delete, migrate, or replicate. Cold Shelves keep replicas.
