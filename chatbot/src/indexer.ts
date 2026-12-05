// Incremental crawler/indexer. Each invocation does a small, bounded amount of work so it fits the
// Workers Free limits (10 ms CPU, 50 subrequests); the cron keeps calling it until everything is fresh.
import type { Env } from "./env.ts";
import { num } from "./env.ts";
import { extractPage } from "./extract.ts";
import { chunkId, chunkText, isAllowedByRobots, normalizePageUrl, parseRobotsDisallow, parseSitemapLocs, sha256Hex, type Chunk } from "./text.ts";
import { embed } from "./ai.ts";

const UA = "MediumMindsSiteAssistant/1.0 (+https://mediumminds.com)";
const PAGES_PER_RUN = 3;
const MAX_PAGES = 200;
/** Chunk id used for the site-wide footer (company contact details). */
export const FOOTER_URL_SUFFIX = "#site-footer";

async function kvGet(env: Env, key: string): Promise<string | null> {
  const row = await env.DB.prepare("SELECT value FROM kv WHERE key = ?").bind(key).first<{ value: string }>();
  return row?.value ?? null;
}
async function kvSet(env: Env, key: string, value: string) {
  await env.DB.prepare("INSERT INTO kv(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(key, value).run();
}

async function fetchText(url: string): Promise<string | null> {
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA }, redirect: "follow" });
    return r.ok ? await r.text() : null;
  } catch {
    return null;
  }
}

async function getDisallow(env: Env): Promise<string[]> {
  const robots = await fetchText(new URL("/robots.txt", env.SITE_URL).href);
  return robots ? parseRobotsDisallow(robots) : [];
}

/**
 * Discovery: reads robots.txt and sitemap.xml (following sitemap indexes one level), queues new pages,
 * marks pages that vanished from the site as gone, and re-queues pages older than the refresh interval.
 */
export async function discover(env: Env, force = false): Promise<{ queued: number; known: number }> {
  const disallow = await getDisallow(env);
  await kvSet(env, "robots_disallow", JSON.stringify(disallow));

  const found = new Set<string>();
  const home = normalizePageUrl("/", env.SITE_URL, env.SITE_URL)!;
  found.add(home);

  const sitemapXml = await fetchText(new URL("/sitemap.xml", env.SITE_URL).href);
  if (sitemapXml) {
    for (const loc of parseSitemapLocs(sitemapXml)) {
      if (/\.xml$/i.test(loc)) {
        const child = await fetchText(loc);
        if (child) for (const l of parseSitemapLocs(child)) addUrl(l);
      } else addUrl(loc);
    }
  }
  function addUrl(raw: string) {
    const u = normalizePageUrl(raw, env.SITE_URL, env.SITE_URL);
    if (u && isAllowedByRobots(u, disallow) && found.size < MAX_PAGES) found.add(u);
  }

  const stmts = [...found].map((u) =>
    env.DB.prepare("INSERT INTO pages(url, status) VALUES(?, 'pending') ON CONFLICT(url) DO UPDATE SET status = CASE WHEN status = 'gone' THEN 'pending' ELSE status END").bind(u),
  );
  if (stmts.length) await env.DB.batch(stmts);

  const staleBefore = force ? Date.now() + 1 : Date.now() - num(env.REINDEX_INTERVAL_HOURS, 24) * 3600_000;
  await env.DB.prepare("UPDATE pages SET status = 'pending' WHERE status IN ('indexed','error') AND (last_indexed_at IS NULL OR last_indexed_at < ?)").bind(staleBefore).run();

  await kvSet(env, "last_discovery", String(Date.now()));
  const known = await env.DB.prepare("SELECT COUNT(*) AS n FROM pages WHERE status != 'gone'").first<{ n: number }>();
  const queued = await env.DB.prepare("SELECT COUNT(*) AS n FROM pages WHERE status = 'pending'").first<{ n: number }>();
  return { queued: queued?.n ?? 0, known: known?.n ?? 0 };
}

/** Replaces all chunks/vectors stored for `url` with `chunks`. */
async function storeChunks(env: Env, url: string, title: string, chunks: Chunk[]) {
  const old = await env.DB.prepare("SELECT id FROM chunks WHERE url = ?").bind(url).all<{ id: string }>();
  const oldIds = old.results.map((r) => r.id);

  const ids = await Promise.all(chunks.map((_, i) => chunkId(url, i)));
  if (chunks.length) {
    // embeddinggemma document prefix: "title: ... | text: ..."
    const vectors = await embed(env, chunks.map((c) => `title: ${title}${c.section ? " - " + c.section : ""} | text: ${c.text}`));
    await env.VECTORS.upsert(
      chunks.map((c, i) => ({
        id: ids[i],
        values: vectors[i],
        metadata: { url: url.replace(FOOTER_URL_SUFFIX, ""), title, section: c.section, text: c.text.slice(0, 2000) },
      })),
    );
  }
  const stale = oldIds.filter((id) => !ids.includes(id));
  if (stale.length) await env.VECTORS.deleteByIds(stale);

  await env.DB.batch([
    env.DB.prepare("DELETE FROM chunks WHERE url = ?").bind(url),
    ...chunks.map((c, i) => env.DB.prepare("INSERT INTO chunks(id, url, title, section, text, position) VALUES(?,?,?,?,?,?)").bind(ids[i], url, title, c.section, c.text, i)),
  ]);
}

async function removePage(env: Env, url: string) {
  await storeChunks(env, url, "", []);
  await env.DB.prepare("UPDATE pages SET status = 'gone', chunk_count = 0 WHERE url = ?").bind(url).run();
}

/** Fetches, extracts and (re)indexes one page. Returns a short status string. */
export async function indexPage(env: Env, url: string, disallow: string[]): Promise<string> {
  if (!isAllowedByRobots(url, disallow)) {
    await removePage(env, url);
    return "blocked-by-robots";
  }
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html" }, redirect: "follow" });
  if (res.status === 404 || res.status === 410) {
    await removePage(env, url);
    return `gone-${res.status}`;
  }
  if (!res.ok || !(res.headers.get("content-type") ?? "").includes("text/html")) {
    await env.DB.prepare("UPDATE pages SET status = 'error', error = ?, last_indexed_at = ? WHERE url = ?").bind(`HTTP ${res.status}`, Date.now(), url).run();
    return `error-${res.status}`;
  }

  const page = await extractPage(res, url);
  if (page.noindex) {
    await removePage(env, url);
    return "noindex";
  }

  // queue newly discovered internal links (link-following complements the sitemap)
  const newLinks = new Set<string>();
  for (const href of page.links) {
    const u = normalizePageUrl(href, url, env.SITE_URL);
    if (u && u !== url && isAllowedByRobots(u, disallow)) newLinks.add(u);
  }
  if (newLinks.size) {
    const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM pages").first<{ n: number }>();
    if ((count?.n ?? 0) < MAX_PAGES) {
      await env.DB.batch([...newLinks].map((u) => env.DB.prepare("INSERT INTO pages(url, status) VALUES(?, 'pending') ON CONFLICT(url) DO NOTHING").bind(u)));
    }
  }

  const home = normalizePageUrl("/", env.SITE_URL, env.SITE_URL);
  // Page name for source links: the page's <h1> (the <title> is the same on every page of this site).
  const pathName = new URL(url).pathname.replace(/\//g, " ").trim();
  const title = url === home ? "MediumMinds — Home" : page.h1 || pathName.replace(/^\w/, (c) => c.toUpperCase()) || page.title;
  // The meta description is site-wide here, so it is only indexed once (from the home page).
  const text = (url === home && page.description ? `## About MediumMinds\n${page.description}\n` : "") + page.body;
  const hash = await sha256Hex(title + "\n" + text + "\n" + page.footer);
  const prev = await env.DB.prepare("SELECT content_hash FROM pages WHERE url = ?").bind(url).first<{ content_hash: string | null }>();

  if (prev?.content_hash === hash) {
    await env.DB.prepare("UPDATE pages SET status = 'indexed', last_indexed_at = ?, error = NULL WHERE url = ?").bind(Date.now(), url).run();
    return "unchanged";
  }

  const chunks = chunkText(text);
  await storeChunks(env, url, title, chunks);

  // The footer (company contact details) is identical on every page: index it once, from the home page.
  if (url === home && page.footer) {
    await storeChunks(env, url + FOOTER_URL_SUFFIX, "MediumMinds contact details (site footer)", chunkText("## Contact details and links\n" + page.footer));
  }

  await env.DB.prepare("UPDATE pages SET status = 'indexed', title = ?, content_hash = ?, chunk_count = ?, last_indexed_at = ?, error = NULL WHERE url = ?")
    .bind(title, hash, chunks.length, Date.now(), url)
    .run();
  return `indexed-${chunks.length}-chunks`;
}

/**
 * One bounded unit of indexing work: runs discovery when due, then indexes up to PAGES_PER_RUN
 * pending pages. Safe to call repeatedly (cron, or the admin endpoint).
 */
export async function indexStep(env: Env, opts: { force?: boolean } = {}) {
  const last = Number((await kvGet(env, "last_discovery")) ?? 0);
  const due = Date.now() - last > num(env.REINDEX_INTERVAL_HOURS, 24) * 3600_000;
  let discovery: { queued: number; known: number } | null = null;
  if (opts.force || due) discovery = await discover(env, opts.force);

  const disallow: string[] = JSON.parse((await kvGet(env, "robots_disallow")) ?? "[]");
  const pending = await env.DB.prepare("SELECT url FROM pages WHERE status = 'pending' ORDER BY url LIMIT ?").bind(PAGES_PER_RUN).all<{ url: string }>();

  const results: Record<string, string> = {};
  for (const { url } of pending.results) {
    try {
      results[url] = await indexPage(env, url, disallow);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      await env.DB.prepare("UPDATE pages SET status = 'error', error = ?, last_indexed_at = ? WHERE url = ?").bind(msg.slice(0, 300), Date.now(), url).run();
      results[url] = `error: ${msg.slice(0, 120)}`;
    }
  }
  const remaining = await env.DB.prepare("SELECT COUNT(*) AS n FROM pages WHERE status = 'pending'").first<{ n: number }>();
  return { discovery, processed: results, remaining: remaining?.n ?? 0 };
}

export async function indexStatus(env: Env) {
  const pages = await env.DB.prepare("SELECT url, title, status, chunk_count, last_indexed_at, error FROM pages ORDER BY url").all();
  const chunks = await env.DB.prepare("SELECT COUNT(*) AS n FROM chunks").first<{ n: number }>();
  return { pages: pages.results, totalChunks: chunks?.n ?? 0, lastDiscovery: Number((await kvGet(env, "last_discovery")) ?? 0) };
}
