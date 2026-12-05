export interface Env {
  AI: Ai;
  VECTORS: VectorizeIndex;
  DB: D1Database;

  SITE_URL: string;
  CONTACT_URL: string;
  ALLOWED_ORIGINS: string;
  CHAT_MODEL: string;
  EMBED_MODEL: string;
  GLOBAL_DAILY_LIMIT: string;
  IP_DAILY_LIMIT: string;
  IP_MINUTE_LIMIT: string;
  REINDEX_INTERVAL_HOURS: string;

  /** Secret: bearer token for /admin/* endpoints. */
  ADMIN_TOKEN?: string;
}

export const num = (v: string | undefined, fallback: number): number => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};
