// Page text extraction with the Workers-native streaming HTMLRewriter (cheap on CPU).
//
// Note: HTMLRewriter keeps only ONE end-tag callback per element, so every body element goes through
// a single handler that decides all of its effects (skip / footer / heading / block / link) together.
import { collapseWhitespace } from "./text.ts";

export interface ExtractedPage {
  title: string;
  /** Text of the first <h1> (used as a human-friendly page name). */
  h1: string;
  description: string;
  /** Main page text; headings are prefixed with "## ". Header/nav/scripts/hidden content excluded. */
  body: string;
  /** Site footer text (company contact details), captured separately so it is indexed once. */
  footer: string;
  /** Every href found on the page (raw, unresolved). */
  links: string[];
  /** robots meta says noindex */
  noindex: boolean;
}

const SKIP_TAGS = new Set(["script", "style", "noscript", "svg", "template", "iframe", "canvas", "header", "nav", "form", "button", "select", "textarea", "dialog"]);
const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4"]);
const BLOCK_TAGS = new Set(["p", "div", "section", "article", "aside", "main", "li", "ul", "ol", "tr", "td", "th", "blockquote", "figcaption", "dd", "dt", "h5", "h6"]);
const VOID_TAGS = new Set(["br", "img", "input", "hr", "meta", "link", "source", "wbr", "area", "col", "embed", "track", "base", "param"]);

export async function extractPage(res: Response, pageUrl: string): Promise<ExtractedPage> {
  const out: ExtractedPage = { title: "", h1: "", description: "", body: "", footer: "", links: [], noindex: false };
  let body = "";
  let footer = "";
  let skipDepth = 0;
  let footerDepth = 0;
  let inTitle = false;
  let h1State: 0 | 1 | 2 = 0; // 0 = not seen, 1 = inside first h1, 2 = done
  const siteHost = new URL(pageUrl).hostname.replace(/^www\./, "");

  const append = (s: string) => {
    if (skipDepth > 0) return;
    if (h1State === 1) out.h1 += s;
    if (footerDepth > 0) footer += s;
    else body += s;
  };

  const rewriter = new HTMLRewriter()
    .on("head title", {
      element(el) {
        inTitle = true;
        el.onEndTag(() => {
          inTitle = false;
        });
      },
      text(t) {
        if (inTitle) out.title += t.text;
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        out.description = el.getAttribute("content") ?? "";
      },
    })
    .on('meta[name="robots"]', {
      element(el) {
        if (/noindex/i.test(el.getAttribute("content") ?? "")) out.noindex = true;
      },
    })
    .on("body *", {
      element(el) {
        const tag = el.tagName.toLowerCase();

        if (tag === "a") {
          const href = el.getAttribute("href");
          if (href) out.links.push(href);
        }
        if (VOID_TAGS.has(tag)) {
          if (tag === "br") append("\n");
          return;
        }

        const ends: (() => void)[] = [];
        const skip = SKIP_TAGS.has(tag) || el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true";
        if (skip) {
          skipDepth++;
          ends.push(() => skipDepth--);
        }
        if (tag === "footer") {
          footerDepth++;
          ends.push(() => footerDepth--);
        }
        if (tag === "h1" && h1State === 0 && skipDepth === 0) {
          h1State = 1;
          ends.push(() => (h1State = 2));
        }
        if (HEADING_TAGS.has(tag)) {
          append("\n## ");
          ends.push(() => append("\n"));
        } else if (BLOCK_TAGS.has(tag)) {
          append("\n");
          ends.push(() => append("\n"));
        }
        if (tag === "span" || tag === "a") ends.push(() => append(" "));
        if (tag === "a") {
          // keep external links (live project sites, social profiles) and mail/phone as visible facts
          const suffix = linkSuffix(el.getAttribute("href"), pageUrl, siteHost);
          if (suffix) ends.push(() => append(suffix));
        }

        if (ends.length) {
          // run in reverse so outer effects (skip/footer) end after the inner text effects
          el.onEndTag(() => {
            for (let i = ends.length - 1; i >= 0; i--) ends[i]();
          });
        }
      },
      text(t) {
        append(t.text);
      },
    });

  // Consume the transformed stream; we only need the side effects of the handlers.
  await rewriter.transform(res).arrayBuffer();

  out.title = collapseWhitespace(decodeEntities(out.title));
  out.h1 = collapseWhitespace(decodeEntities(out.h1)).replace(/^## /, "");
  out.description = collapseWhitespace(decodeEntities(out.description));
  out.body = collapseWhitespace(decodeEntities(body));
  out.footer = collapseWhitespace(decodeEntities(footer));
  return out;
}

function linkSuffix(href: string | null, pageUrl: string, siteHost: string): string | null {
  if (!href) return null;
  try {
    const u = new URL(href, pageUrl);
    if ((u.protocol === "https:" || u.protocol === "http:") && u.hostname.replace(/^www\./, "") !== siteHost) return ` (${u.href}) `;
    if (u.protocol === "mailto:" || u.protocol === "tel:") return ` (${decodeURIComponent(u.pathname)}) `;
  } catch {
    /* ignore malformed href */
  }
  return null;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, "&")
    .replace(/\uFFFD/g, "");
}
