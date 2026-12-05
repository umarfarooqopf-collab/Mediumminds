import { test } from "node:test";
import assert from "node:assert/strict";
import { chunkText, citedNumbers, cleanModelOutput, isAllowedByRobots, normalizePageUrl, parseRobotsDisallow, parseSitemapLocs } from "../src/text.ts";

const SITE = "https://mediumminds.com";

test("normalizePageUrl keeps public pages and canonicalises them", () => {
  assert.equal(normalizePageUrl("/about", SITE, SITE), "https://mediumminds.com/about/");
  assert.equal(normalizePageUrl("https://www.mediumminds.com/work/", SITE, SITE), "https://mediumminds.com/work/");
  assert.equal(normalizePageUrl("/careers.html", SITE, SITE), "https://mediumminds.com/careers/");
  assert.equal(normalizePageUrl("/team/#lead", SITE, SITE), "https://mediumminds.com/team/");
  assert.equal(normalizePageUrl("/", SITE, SITE), "https://mediumminds.com/");
});

test("normalizePageUrl rejects private, external and asset URLs", () => {
  for (const href of ["/admin/login", "/admin/dashboard/", "/backend/admin_data.php", "/uploads/resumes/x.pdf", "/projects/hms.png", "/_next/static/a.js", "https://y-ado.org/", "mailto:a@b.c", "tel:+92", "javascript:alert(1)"]) {
    assert.equal(normalizePageUrl(href, SITE, SITE), null, href);
  }
});

test("robots.txt parsing honours the * group only", () => {
  const robots = "User-agent: Googlebot\nDisallow: /g-only\n\nUser-agent: *\nDisallow: /admin/\nDisallow: /private # comment\nAllow: /\n";
  const d = parseRobotsDisallow(robots);
  assert.deepEqual(d, ["/admin/", "/private"]);
  assert.equal(isAllowedByRobots("https://mediumminds.com/admin/login/", d), false);
  assert.equal(isAllowedByRobots("https://mediumminds.com/g-only/", d), true);
});

test("sitemap <loc> extraction", () => {
  const xml = `<?xml version="1.0"?><urlset><url><loc>https://mediumminds.com/</loc></url><url><loc> https://mediumminds.com/about/ </loc></url></urlset>`;
  assert.deepEqual(parseSitemapLocs(xml), ["https://mediumminds.com/", "https://mediumminds.com/about/"]);
});

test("chunkText keeps sections, respects size, drops duplicates", () => {
  const long = "Sentence about software. ".repeat(80);
  const svc = "We build web apps and mobile apps for clients. ".repeat(6);
  const text = `## Services\n${svc}\n## Projects\n${long}\n## Services\n${svc}`;
  const chunks = chunkText(text, 500, 80);
  assert.ok(chunks.length >= 3);
  assert.ok(chunks.every((c) => c.text.length <= 600), "chunk too long");
  assert.equal(chunks[0].section, "Services");
  assert.ok(chunks.some((c) => c.section === "Projects"));
  assert.equal(chunks.filter((c) => c.text.startsWith("Services\n" + svc.trim().slice(0, 40))).length, 1, "duplicate chunk kept");
});

test("chunkText merges tiny intro sections into the next section", () => {
  const chunks = chunkText("## Our Work\nExplore our portfolio.\n## CARIPD\nA web platform for indigenous persons with disabilities. ".repeat(1) + "More detail. ".repeat(20));
  assert.equal(chunks.length, 1);
  assert.equal(chunks[0].section, "Our Work");
  assert.ok(chunks[0].text.includes("CARIPD") && chunks[0].text.includes("Explore our portfolio."));
});

test("citations and model-output cleanup", () => {
  assert.deepEqual(citedNumbers("We do X [2]. Also Y [1][2]."), [2, 1]);
  assert.equal(cleanModelOutput("<think>internal</think>Final answer."), "Final answer.");
  assert.equal(cleanModelOutput("<|channel|>analysis<|message|>hmm<|channel|>final<|message|>Hi there"), "Hi there");
});
