// MediumMinds website chatbot — Cloudflare Worker entry point.
//
//   POST /chat             public, CORS-restricted, rate-limited: { message, history } -> { answer, sources }
//   GET  /health           public: liveness + index size (no private data)
//   POST /admin/reindex    Bearer ADMIN_TOKEN: { force?: boolean } -> runs one bounded indexing step
//   GET  /admin/status     Bearer ADMIN_TOKEN: per-page index status
//   cron */15              incremental re-index + purge of expired rate-limit rows
import type { Env } from "./env.ts";
import { answer } from "./chat.ts";
import { indexStatus, indexStep } from "./indexer.ts";
import { allowedOrigin, checkRateLimit, corsHeaders, isAdmin, json, parseChatInput, purgeExpiredRateLimits } from "./security.ts";

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const origin = allowedOrigin(env, req.headers.get("Origin"));
    const cors = corsHeaders(origin);

    try {
      if (url.pathname === "/chat") {
        if (req.method === "OPTIONS") return new Response(null, { status: origin ? 204 : 403, headers: cors });
        if (req.method !== "POST") return json({ error: "Method not allowed." }, 405, cors);
        // Only browsers on the MediumMinds site may call the chat endpoint.
        if (!origin) return json({ error: "Origin not allowed." }, 403, cors);

        const parsed = await parseChatInput(req);
        if (!parsed.ok) return json({ error: parsed.error }, 400, cors);

        const rl = await checkRateLimit(req, env);
        if (!rl.ok) {
          const msg =
            rl.reason === "minute"
              ? "You're sending messages too quickly. Please wait a minute and try again."
              : `The assistant has reached its daily limit. Please try again tomorrow or contact us at ${env.CONTACT_URL}`;
          return json({ error: msg, code: rl.reason }, 429, { ...cors, "Retry-After": String(rl.retryAfter) });
        }

        const result = await answer(env, parsed.value);
        return json(result, 200, cors);
      }

      if (url.pathname === "/health" && req.method === "GET") {
        const row = await env.DB.prepare("SELECT COUNT(*) AS pages, SUM(chunk_count) AS chunks FROM pages WHERE status = 'indexed'").first<{ pages: number; chunks: number }>();
        return json({ ok: true, indexedPages: row?.pages ?? 0, chunks: row?.chunks ?? 0 });
      }

      if (url.pathname.startsWith("/admin/")) {
        if (!isAdmin(req, env)) return json({ error: "Unauthorized." }, 401);
        if (url.pathname === "/admin/reindex" && req.method === "POST") {
          const body = (await req.json().catch(() => ({}))) as { force?: boolean };
          return json(await indexStep(env, { force: body.force === true }));
        }
        if (url.pathname === "/admin/status" && req.method === "GET") return json(await indexStatus(env));
      }

      return json({ error: "Not found." }, 404, cors);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error("request failed", url.pathname, msg);
      // Workers AI daily allowance exhausted, or model unavailable
      const quota = /4006|neuron|quota|limit/i.test(msg);
      return json(
        {
          error: quota
            ? `The assistant is temporarily unavailable. Please try again later or contact us at ${env.CONTACT_URL}`
            : `Sorry, something went wrong. Please try again, or contact us at ${env.CONTACT_URL}`,
        },
        quota ? 503 : 500,
        cors,
      );
    }
  },

  async scheduled(_event: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(
      (async () => {
        await purgeExpiredRateLimits(env);
        const r = await indexStep(env);
        console.log("index step", JSON.stringify({ processed: r.processed, remaining: r.remaining, discovery: r.discovery }));
      })(),
    );
  },
} satisfies ExportedHandler<Env>;
