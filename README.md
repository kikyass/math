# Mathematics of Compression

An educational, interactive textbook and public-facing summary of the mathematics research in the Math workspace. The lessons distinguish mathematical identities from prototype results and benchmark observations. The previous Research Atlas application remains available at `/research-atlas/`.

## Contents

- `public/` — the static textbook, interactive lessons, source notes, and the preserved Research Atlas snapshot.
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration for the `math` Worker.

## Preview and publish

Use Node.js and Wrangler 4:

```powershell
npx wrangler dev
npx wrangler deploy
```

The production Worker is `math`; its intended workers.dev address is `https://math.johnny13tl.workers.dev`. Static pages and both learning labs run in the browser. The site has no API, account system, analytics, or external runtime dependency. Reading progress and theme preference are stored only in the visitor's browser.

## Research scope

The public notes summarize evidence and limitations; they do not include raw research datasets, downloaded corpora, human genomic reads, local environments, credentials, or private annotations. Each study summary names its source document in the original Math workspace. The Research Atlas snapshot was already publicly served at the production URL and is retained as a separate route.

The GitHub account connected for this task is `kikyass`; the repository is therefore published at `https://github.com/kikyass/math`.
