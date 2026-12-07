# Audit method — how to fetch and extract the signals

The whole skill rests on reading the bytes a crawler actually receives. Do the
fetching with your own tools. You can either extract the signals inline, or
(when you want it mechanical and repeatable) save the checker below to a local
temp file and run it. Nothing here fetches or executes remote code — it only
reads the target page.

## User-Agents to send
Fetch each URL twice and compare:
- **Browser:** `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36`
- **Googlebot:** `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)`
- (optional) Bingbot / YandexBot — they often get metadata in `<head>` when
  Googlebot does not, which is itself the diagnosis.

## What to extract, per URL
- **Status chain:** follow redirects manually (don't auto-follow) so you see each
  hop's status + `Location`. Flag 302-where-301, chains, loops.
- **`x-robots-tag`** HTTP header (a noindex can hide here, not just in the meta).
- Split the HTML at `</head>`. For `<title>`, `<link rel=canonical>` and
  `<meta name=robots>`, record whether each sits in `<head>` or in `<body>`.
  **Body placement for Googlebot is the headline finding.**
- `<h1>` count (want exactly 1), `<html lang>`, `<meta name=viewport>`.
- `og:title`, `og:image`.
- Every `<script type="application/ld+json">`: parse it and list each `@type`;
  flag blocks that fail to parse (invalid JSON kills the rich result).

## Quick manual checks (no script)
- Status + headers only: `curl -sI -A "<Googlebot UA>" "<url>"` — read the HTTP
  status line, any `Location`, and `x-robots-tag`.
- Head vs body: fetch the page and look at whether `<link rel="canonical">`
  appears before `</head>` or after `<body>`.

## Optional local checker (save to a temp .mjs and run with Node 18+)
Save as e.g. `/tmp/seo-audit-check.mjs`, then `node /tmp/seo-audit-check.mjs --crawler googlebot <url>`:

```javascript
// Zero-dependency technical SEO checker (Node 18+, global fetch).
const UA = {
  googlebot: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  bingbot: "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
  yandex: "Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)",
  browser: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
};
const args = process.argv.slice(2);
let crawler = "browser"; const urls = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--crawler") crawler = args[++i] || "browser";
  else urls.push(args[i]);
}
const ua = UA[crawler] || UA.browser;

async function fetchChain(url, maxHops = 10) {
  const chain = []; let current = url;
  for (let hop = 0; hop < maxHops; hop++) {
    let res;
    try {
      res = await fetch(current, { redirect: "manual", headers: { "User-Agent": ua, Accept: "text/html,*/*" } });
    } catch (e) { chain.push({ url: current, status: 0, error: String(e.message || e) }); return { chain, final: null, body: "" }; }
    const loc = res.headers.get("location");
    chain.push({ url: current, status: res.status, location: loc || null });
    if (res.status >= 300 && res.status < 400 && loc) { current = new URL(loc, current).toString(); continue; }
    const ct = res.headers.get("content-type") || "";
    const body = ct.includes("html") || ct === "" ? await res.text() : "";
    return { chain, final: { url: current, status: res.status, contentType: ct, xRobots: res.headers.get("x-robots-tag") }, body };
  }
  return { chain, final: null, body: "", error: "too many redirects" };
}
function splitHeadBody(html) {
  const headClose = html.search(/<\/head>/i);
  if (headClose === -1) return { head: html, body: "" };
  const bodyOpen = html.search(/<body[\s>]/i);
  return { head: html.slice(0, headClose), body: bodyOpen === -1 ? html.slice(headClose) : html.slice(bodyOpen) };
}
const first = (re, s) => { const m = re.exec(s); return m ? m[1].trim() : null; };
function analyze(html) {
  const { head, body } = splitHeadBody(html);
  const titleRe = /<title[^>]*>([\s\S]*?)<\/title>/i;
  const canonRe = /<link[^>]+rel=["']canonical["'][^>]*>/i;
  const canonHrefRe = /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i;
  const robotsRe = /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i;
  const where = (re) => (re.test(head) ? "head" : re.test(body) ? "BODY" : null);
  const jsonLd = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => {
    try { const p = JSON.parse(m[1].trim()); const types = [];
      const walk = (o) => { if (!o || typeof o !== "object") return; if (Array.isArray(o)) return o.forEach(walk);
        if (o["@type"]) types.push(Array.isArray(o["@type"]) ? o["@type"].join("+") : o["@type"]); if (o["@graph"]) walk(o["@graph"]); };
      walk(p); return { ok: true, types };
    } catch (e) { return { ok: false, error: String(e.message || e) }; }
  });
  return {
    title: first(titleRe, html), titleIn: where(titleRe),
    canonical: first(canonHrefRe, html), canonicalIn: where(canonRe),
    robots: first(robotsRe, html), robotsIn: where(robotsRe),
    h1Count: (html.match(/<h1[\s>]/gi) || []).length,
    lang: first(/<html[^>]+lang=["']([^"']+)["']/i, html),
    viewport: /<meta[^>]+name=["']viewport["']/i.test(html),
    ogImage: first(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i, html),
    jsonLd,
  };
}
for (const url of urls) {
  const { chain, final, body, error } = await fetchChain(url);
  console.log("\n" + "=".repeat(60) + `\nURL: ${url}  [${crawler}]`);
  if (error) { console.log("  ERROR:", error); continue; }
  console.log("  chain:", chain.map((c) => c.status + (c.location ? " → " + c.location : "")).join("  |  "));
  if (final?.xRobots) console.log("  x-robots-tag:", final.xRobots);
  if (!body) { console.log("  (no HTML)"); continue; }
  const a = analyze(body);
  console.log(`  title [${a.titleIn || "MISSING"}]: ${a.title || "—"}`);
  console.log(`  canonical [${a.canonicalIn || "none"}]: ${a.canonical || "—"}${a.canonicalIn === "BODY" ? "  ⚠️ in <BODY> — Googlebot ignores it" : ""}`);
  console.log(`  robots [${a.robotsIn || "none"}]: ${a.robots || "(default index,follow)"}`);
  console.log(`  H1 count: ${a.h1Count}${a.h1Count !== 1 ? " ⚠️ want 1" : ""}   lang: ${a.lang || "⚠️ missing"}   viewport: ${a.viewport ? "ok" : "⚠️"}`);
  console.log(`  og:image: ${a.ogImage || "⚠️ missing"}`);
  a.jsonLd.forEach((j) => console.log("  JSON-LD:", j.ok ? j.types.join(", ") : "⚠️ INVALID — " + j.error));
}
```

The tell: if canonical/title show up in `<head>` for a browser but in `<BODY>`
for Googlebot, that's the Next.js streaming-metadata indexing bug — fix it in
`seo-meta`.
