// Local test harness: runs the real extractor + chunker on a live page inside workerd.
//   GET /?url=https://mediumminds.com/about/
import { extractPage } from "../src/extract.ts";
import { chunkText, normalizePageUrl } from "../src/text.ts";

export default {
  async fetch(req: Request): Promise<Response> {
    const target = new URL(req.url).searchParams.get("url") ?? "https://mediumminds.com/";
    const res = await fetch(target, { headers: { "User-Agent": "MediumMindsSiteAssistant/1.0" } });
    const t0 = Date.now();
    const page = await extractPage(res, target);
    const chunks = chunkText(page.body);
    const internal = [...new Set(page.links.map((h) => normalizePageUrl(h, target, "https://mediumminds.com")).filter(Boolean))];
    return Response.json({ ms: Date.now() - t0, title: page.title, h1: page.h1, description: page.description, noindex: page.noindex, bodyChars: page.body.length, footer: page.footer, internalLinks: internal, chunks });
  },
};
