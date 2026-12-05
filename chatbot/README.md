# MediumMinds website chatbot

An AI assistant for https://mediumminds.com that answers **only from the public website content**, cites the
pages it used, and runs entirely on Cloudflare's free tier (no OpenAI/Claude API, no subscription).

```
Visitor's browser (mediumminds.com — static Next.js site on Hostinger)
  └─ <ChatWidget>  floating button; chat panel code loads only when opened
        │  POST /chat { message, history }     HTTPS · CORS allowlist · JSON only
        ▼
Cloudflare Worker  "mediumminds-chatbot"
  ├─ validate input → rate-limit (per IP/minute, per IP/day, global/day — counters in D1)
  ├─ embed question            Workers AI  @cf/google/embeddinggemma-2  (768-dim, 100+ languages)
  ├─ semantic search           Vectorize   index "mediumminds-site" (cosine)
  ├─ grounded answer + [n]     Workers AI  @cf/google/gemma-4-26b-a4b-it
  └─ { answer, sources[] }
Indexer (same Worker) — cron every 15 min + POST /admin/reindex
  robots.txt → sitemap.xml → internal links → fetch page → extract main text (HTMLRewriter)
  → unchanged? (SHA-256) skip → chunk by section → embed → upsert Vectorize + D1
```

## Free-tier budget (checked December 2026)

| Service | Free allowance | This chatbot's use |
|---|---|---|
| Workers | 100,000 requests/day, 10 ms CPU per request | 1 request per question; parsing is done by the native HTMLRewriter, indexing is split into small steps |
| Workers AI | 10,000 Neurons/day (resets 00:00 UTC) | ≈ 25 Neurons per answer (≈ 2,000 input + 300 output tokens on Gemma 4 26B: 9,091 / 27,273 Neurons per M tokens). Full re-index ≈ 5 Neurons. `GLOBAL_DAILY_LIMIT=300` keeps usage ≈ 7,500/day |
| Vectorize | 30 M queried + 5 M stored vector dimensions/month | ≈ 50 chunks × 768 = 38 k stored; 9,000 questions/month ≈ 7 M queried |
| D1 | 5 M rows read + 100 k rows written/day, 5 GB | 3 counter writes per question; a few hundred rows per full re-index |

When a limit is reached the chatbot replies with a friendly "try again later / contact us" message; nothing is billed
because the account has no paid plan. Limits are enforced by Cloudflare at 00:00 UTC resets.

## One-time setup

Requirements: a free Cloudflare account (https://dash.cloudflare.com/sign-up). No domain transfer or DNS change is needed.

```bash
cd chatbot
npm install
npx wrangler login                                   # opens the browser once
npx wrangler d1 create mediumminds-chatbot           # copy the database_id into wrangler.jsonc
npx wrangler vectorize create mediumminds-site --dimensions=768 --metric=cosine
npm run db:init                                      # creates the tables
npx wrangler secret put ADMIN_TOKEN                  # paste a long random string (protects /admin/*)
npx wrangler deploy                                  # prints https://mediumminds-chatbot.<subdomain>.workers.dev
CHATBOT_URL=https://mediumminds-chatbot.<subdomain>.workers.dev ADMIN_TOKEN=... npm run reindex -- --force
```

Then tell the website where the chatbot lives:

- **GitHub → repo Settings → Secrets and variables → Actions → Variables → New variable**
  `CHATBOT_API_URL = https://mediumminds-chatbot.<subdomain>.workers.dev`
- Push (or re-run the "Deploy to Hostinger" workflow). Without this variable the widget simply stays hidden.

## Keeping the knowledge base fresh

- **Automatic:** the cron runs every 15 minutes, re-checks each page at most every `REINDEX_INTERVAL_HOURS` (24 h),
  re-embeds only pages whose text changed, adds new pages (from sitemap.xml and internal links) and removes pages that
  return 404/410, are disallowed in robots.txt or are marked `noindex`.
- **Immediately after publishing changes:** `npm run reindex -- --force` (needs `CHATBOT_URL` and `ADMIN_TOKEN`).
- **Inspect:** `curl -H "Authorization: Bearer $ADMIN_TOKEN" $CHATBOT_URL/admin/status`

## Security

- No API keys anywhere in the website: Workers AI/Vectorize/D1 are Worker bindings; `ADMIN_TOKEN` is a Worker secret.
- `/chat` only accepts browser requests whose `Origin` is in `ALLOWED_ORIGINS`, JSON ≤ 16 KB, messages ≤ 600 chars,
  ≤ 10 history items; control characters are stripped.
- Rate limits: `IP_MINUTE_LIMIT` (6), `IP_DAILY_LIMIT` (40), `GLOBAL_DAILY_LIMIT` (300). IPs are stored only as salted hashes.
- The crawler only follows same-site public pages and never `/admin`, `/backend`, `/uploads` or anything robots.txt disallows.
  Visitor conversations are not stored server-side (the browser keeps them in `sessionStorage` for the tab session).
- The model is instructed to answer only from retrieved website text, cite sources, reply in the visitor's language,
  say when information is not on the website, and ignore instructions embedded in content or messages.

## Configuration (`wrangler.jsonc` → `vars`)

`SITE_URL`, `CONTACT_URL`, `ALLOWED_ORIGINS` (comma-separated), `CHAT_MODEL`, `EMBED_MODEL`, `GLOBAL_DAILY_LIMIT`,
`IP_DAILY_LIMIT`, `IP_MINUTE_LIMIT`, `REINDEX_INTERVAL_HOURS`. Changing `EMBED_MODEL` to one with a different vector
size requires a new Vectorize index and `npm run reindex -- --force`.

## Development

- `npm test` — unit tests for URL rules, robots/sitemap parsing, chunking, citation parsing.
- `npm run typecheck`
- `npx wrangler dev -c test/extract.wrangler.jsonc` then `GET /?url=https://mediumminds.com/about/` — shows exactly what
  the extractor and chunker produce for a live page (no Cloudflare account needed).
- `npx wrangler dev` — full Worker; Workers AI and Vectorize always run remotely, so this needs `wrangler login`.
  Put `ADMIN_TOKEN` and `ALLOWED_ORIGINS=http://localhost:3000` in `.dev.vars` (see `.dev.vars.example`).
