// Re-indexes the whole website now (instead of waiting for the 15-minute cron).
//
//   CHATBOT_URL=https://mediumminds-chatbot.<you>.workers.dev ADMIN_TOKEN=... node scripts/reindex.mjs [--force]
//
// --force re-fetches every page; without it only new/stale pages are processed. Unchanged pages are
// detected by content hash and are not re-embedded either way.
const base = process.env.CHATBOT_URL;
const token = process.env.ADMIN_TOKEN;
if (!base || !token) {
  console.error("Set CHATBOT_URL and ADMIN_TOKEN environment variables.");
  process.exit(1);
}
let force = process.argv.includes("--force");
for (let round = 1; round <= 100; round++) {
  const res = await fetch(new URL("/admin/reindex", base), {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ force }),
  });
  if (!res.ok) {
    console.error(`HTTP ${res.status}: ${await res.text()}`);
    process.exit(1);
  }
  const r = await res.json();
  if (r.discovery) console.log(`discovered: ${r.discovery.known} pages, ${r.discovery.queued} queued`);
  for (const [url, status] of Object.entries(r.processed)) console.log(`  ${status.padEnd(22)} ${url}`);
  force = false; // only the first call forces rediscovery
  if (r.remaining === 0) {
    console.log("done.");
    break;
  }
}
