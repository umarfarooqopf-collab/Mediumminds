import type { Env } from "./env.ts";
import { num } from "./env.ts";

// ---------- CORS ----------

export function allowedOrigin(env: Env, origin: string | null): string | null {
  if (!origin) return null;
  const list = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean);
  return list.includes(origin) ? origin : null;
}

export function corsHeaders(origin: string | null): Record<string, string> {
  const h: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (origin) h["Access-Control-Allow-Origin"] = origin;
  return h;
}

export function json(data: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extra,
    },
  });
}

// ---------- Input validation ----------

export const LIMITS = { maxBodyBytes: 16_000, maxMessage: 600, maxHistory: 10, maxHistoryItem: 2000 };

export interface ChatInput {
  message: string;
  history: { role: "user" | "assistant"; content: string }[];
}

// strip control chars except newline/tab
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export async function parseChatInput(req: Request): Promise<{ ok: true; value: ChatInput } | { ok: false; error: string }> {
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return { ok: false, error: "Content-Type must be application/json." };
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > LIMITS.maxBodyBytes) return { ok: false, error: "Request too large." };
  const raw = await req.text();
  if (raw.length > LIMITS.maxBodyBytes) return { ok: false, error: "Request too large." };

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return { ok: false, error: "Invalid JSON." };
  }
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;

  if (typeof b.message !== "string") return { ok: false, error: "message is required." };
  const message = clean(b.message);
  if (!message) return { ok: false, error: "message is empty." };
  if (message.length > LIMITS.maxMessage) return { ok: false, error: `message must be at most ${LIMITS.maxMessage} characters.` };

  const history: ChatInput["history"] = [];
  if (b.history !== undefined) {
    if (!Array.isArray(b.history)) return { ok: false, error: "history must be an array." };
    for (const item of b.history.slice(-LIMITS.maxHistory)) {
      if (!item || typeof item !== "object") return { ok: false, error: "Invalid history item." };
      const { role, content } = item as Record<string, unknown>;
      if ((role !== "user" && role !== "assistant") || typeof content !== "string") return { ok: false, error: "Invalid history item." };
      const c = clean(content).slice(0, LIMITS.maxHistoryItem);
      if (c) history.push({ role, content: c });
    }
  }
  return { ok: true, value: { message, history } };
}

// ---------- Rate limiting (fixed windows in D1) ----------

async function hit(env: Env, key: string, windowMs: number): Promise<number> {
  const now = Date.now();
  const windowStart = Math.floor(now / windowMs) * windowMs;
  const row = await env.DB.prepare(
    "INSERT INTO rate_limits(key, count, expires_at) VALUES(?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = count + 1 RETURNING count",
  )
    .bind(`${key}:${windowStart}`, windowStart + windowMs)
    .first<{ count: number }>();
  return row?.count ?? 1;
}

/** Visitor IPs are only stored as a salted hash, never in clear text. */
async function ipKey(req: Request, env: Env): Promise<string> {
  const ip = req.headers.get("CF-Connecting-IP") ?? "unknown";
  const salt = env.ADMIN_TOKEN ?? "mm";
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${ip}`));
  return Array.from(new Uint8Array(d).slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}

export type RateResult = { ok: true } | { ok: false; reason: "minute" | "ip-day" | "global-day"; retryAfter: number };

export async function checkRateLimit(req: Request, env: Env): Promise<RateResult> {
  const ip = await ipKey(req, env);
  const MIN = 60_000;
  const DAY = 86_400_000;
  const secsToNextDay = Math.ceil((DAY - (Date.now() % DAY)) / 1000);

  if ((await hit(env, `ip:${ip}:m`, MIN)) > num(env.IP_MINUTE_LIMIT, 6)) return { ok: false, reason: "minute", retryAfter: 60 };
  if ((await hit(env, `ip:${ip}:d`, DAY)) > num(env.IP_DAILY_LIMIT, 40)) return { ok: false, reason: "ip-day", retryAfter: secsToNextDay };
  // global cap protects the free 10,000 Neurons/day Workers AI allowance (resets 00:00 UTC)
  if ((await hit(env, "global:d", DAY)) > num(env.GLOBAL_DAILY_LIMIT, 300)) return { ok: false, reason: "global-day", retryAfter: secsToNextDay };
  return { ok: true };
}

export async function purgeExpiredRateLimits(env: Env) {
  await env.DB.prepare("DELETE FROM rate_limits WHERE expires_at < ?").bind(Date.now()).run();
}

// ---------- Admin auth ----------

export function isAdmin(req: Request, env: Env): boolean {
  const token = env.ADMIN_TOKEN;
  if (!token || token.length < 16) return false;
  const got = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (got.length !== token.length) return false;
  // constant-time comparison
  let diff = 0;
  for (let i = 0; i < token.length; i++) diff |= got.charCodeAt(i) ^ token.charCodeAt(i);
  return diff === 0;
}
