// Pure helpers (no Workers APIs) so they can be unit-tested in Node.

/** Paths that are never crawled or indexed, even if linked: private/admin areas and raw assets. */
const BLOCKED_PATH_PREFIXES = ["/admin", "/backend", "/uploads", "/_next", "/api", "/_api", "/cdn-cgi"];
const ASSET_EXT = /\.(png|jpe?g|gif|webp|svg|ico|pdf|zip|css|js|mjs|json|txt|xml|mp4|webm|mp3|woff2?|ttf)$/i;

/**
 * Normalises a link to a canonical page URL on the site, or returns null if it should not be crawled
 * (other host, asset, private path, non-http). Trailing slash matches the site's `trailingSlash: true`.
 */
export function normalizePageUrl(href: string, base: string, siteUrl: string): string | null {
  let u: URL;
  try {
    u = new URL(href, base);
  } catch {
    return null;
  }
  const site = new URL(siteUrl);
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const host = u.hostname.replace(/^www\./, "");
  if (host !== site.hostname.replace(/^www\./, "")) return null;
  const path = u.pathname;
  if (ASSET_EXT.test(path)) return null;
  if (BLOCKED_PATH_PREFIXES.some((p) => path === p || path.startsWith(p + "/"))) return null;
  let clean = path.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  if (!clean.endsWith("/")) clean += "/";
  return `${site.origin}${clean}`;
}

/** Parses robots.txt and returns the Disallow prefixes that apply to user-agent "*". */
export function parseRobotsDisallow(robots: string): string[] {
  const out: string[] = [];
  let applies = false;
  let lastWasAgent = false;
  for (const raw of robots.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, "").trim();
    if (!line) continue;
    const idx = line.indexOf(":");
    if (idx < 0) continue;
    const field = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    if (field === "user-agent") {
      // consecutive User-agent lines form one group
      applies = (lastWasAgent && applies) || value === "*";
      lastWasAgent = true;
      continue;
    }
    lastWasAgent = false;
    if (applies && field === "disallow" && value) out.push(value);
  }
  return out;
}

export function isAllowedByRobots(url: string, disallow: string[]): boolean {
  const path = new URL(url).pathname;
  return !disallow.some((d) => path.startsWith(d));
}

/** Extracts <loc> URLs from a sitemap or sitemap index. */
export function parseSitemapLocs(xml: string): string[] {
  const locs: string[] = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) locs.push(m[1].replace(/&amp;/g, "&"));
  return locs;
}

export function collapseWhitespace(s: string): string {
  return s
    .replace(/[ \t\f\v ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export interface Chunk {
  section: string;
  text: string;
}

/**
 * Splits extracted page text into retrieval chunks. Lines starting with "## " are headings; each
 * chunk carries the nearest heading as its section and stays under `maxChars`, with a small overlap
 * between consecutive chunks of the same section so facts are not cut in half.
 */
export function chunkText(text: string, maxChars = 900, overlap = 120, minChars = 200): Chunk[] {
  const chunks: Chunk[] = [];
  let section = "";
  let buf = "";
  const flush = () => {
    const t = buf.trim();
    if (t.length >= 40) chunks.push({ section, text: t });
    buf = "";
  };
  for (const line of text.split("\n")) {
    const l = line.trim();
    if (!l) continue;
    if (l.startsWith("## ")) {
      const heading = l.slice(3).trim();
      // tiny intro sections (a heading + one line) are merged into the following section
      if (buf.trim().length >= minChars) {
        flush();
        section = heading;
        buf = heading + "\n";
      } else {
        if (!buf.trim()) section = heading;
        buf += heading + "\n";
      }
      continue;
    }
    if (buf.length + l.length + 1 > maxChars && buf.trim().length > 0) {
      const tail = buf.slice(-overlap);
      flush();
      buf = (section ? section + "\n" : "") + (tail.includes(" ") ? tail.slice(tail.indexOf(" ") + 1) : "") + "\n";
    }
    // a single very long line is hard-split on sentence/space boundaries
    let rest = l;
    while (rest.length > maxChars) {
      let cut = rest.lastIndexOf(". ", maxChars);
      if (cut < maxChars / 2) cut = rest.lastIndexOf(" ", maxChars);
      if (cut < maxChars / 2) cut = maxChars;
      buf += rest.slice(0, cut + 1);
      flush();
      buf = (section ? section + "\n" : "");
      rest = rest.slice(cut + 1).trim();
    }
    buf += rest + "\n";
  }
  flush();
  // drop exact duplicates (repeated cards/sections)
  const seen = new Set<string>();
  return chunks.filter((c) => (seen.has(c.text) ? false : (seen.add(c.text), true)));
}

/** Short, stable id for a chunk vector: hash of url + position (Vectorize ids must be <= 64 bytes). */
export async function chunkId(url: string, position: number): Promise<string> {
  const data = new TextEncoder().encode(`${url}#${position}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest).slice(0, 16), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function sha256Hex(s: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Removes reasoning blocks / channel markers some models emit, leaving only the final answer. */
export function cleanModelOutput(s: string): string {
  return s
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/<\|channel\|>analysis[\s\S]*?<\|channel\|>final<\|message\|>/gi, "")
    .replace(/<\|[^|]*\|>/g, "")
    .trim();
}

/** Returns the distinct citation numbers [n] used in an answer, in order of first appearance. */
export function citedNumbers(answer: string): number[] {
  const out: number[] = [];
  const re = /\[(\d{1,2})\]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(answer))) {
    const n = Number(m[1]);
    if (!out.includes(n)) out.push(n);
  }
  return out;
}
