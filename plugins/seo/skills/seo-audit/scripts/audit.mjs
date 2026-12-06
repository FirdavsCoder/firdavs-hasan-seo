#!/usr/bin/env node
// seo-audit — zero-dependency technical SEO checker.
// Usage:
//   node audit.mjs <url> [url2 ...]
//   node audit.mjs --crawler googlebot <url>        spoof a bot User-Agent
//   node audit.mjs --json <url>                     machine-readable output
//
// Node 18+ (uses global fetch). No npm install. Fetches the real bytes a
// crawler sees and reports the signals that actually decide indexing.

const UA = {
  googlebot:
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  bingbot:
    "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
  yandex: "Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)",
  browser:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
};

const args = process.argv.slice(2);
let crawler = "browser";
let asJson = false;
const urls = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--crawler") crawler = args[++i] || "browser";
  else if (args[i] === "--json") asJson = true;
  else urls.push(args[i]);
}
if (!urls.length) {
  console.error("usage: node audit.mjs [--crawler googlebot|bingbot|yandex] [--json] <url> ...");
  process.exit(1);
}
const ua = UA[crawler] || UA.browser;

// Follow redirects manually so we can report the chain + status codes.
async function fetchChain(url, maxHops = 10) {
  const chain = [];
  let current = url;
  for (let hop = 0; hop < maxHops; hop++) {
    let res;
    try {
      res = await fetch(current, {
        redirect: "manual",
        headers: { "User-Agent": ua, Accept: "text/html,*/*" },
      });
    } catch (e) {
      chain.push({ url: current, status: 0, error: String(e.message || e) });
      return { chain, final: null, body: "" };
    }
    const loc = res.headers.get("location");
    chain.push({ url: current, status: res.status, location: loc || null });
    if (res.status >= 300 && res.status < 400 && loc) {
      current = new URL(loc, current).toString();
      continue;
    }
    const ct = res.headers.get("content-type") || "";
    const body = ct.includes("html") || ct === "" ? await res.text() : "";
    return {
      chain,
      final: { url: current, status: res.status, contentType: ct, xRobots: res.headers.get("x-robots-tag") },
      body,
    };
  }
  return { chain, final: null, body: "", error: "too many redirects" };
}

function splitHeadBody(html) {
  const headClose = html.search(/<\/head>/i);
  if (headClose === -1) return { head: html, body: "" };
  const bodyOpen = html.search(/<body[\s>]/i);
  return {
    head: html.slice(0, headClose),
    body: bodyOpen === -1 ? html.slice(headClose) : html.slice(bodyOpen),
  };
}

function firstMatch(re, s) {
  const m = re.exec(s);
  return m ? m[1].trim() : null;
}

function analyze(html) {
  const { head, body } = splitHeadBody(html);
  const titleRe = /<title[^>]*>([\s\S]*?)<\/title>/i;
  const canonRe = /<link[^>]+rel=["']canonical["'][^>]*>/i;
  const canonHrefRe = /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i;
  const robotsRe = /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i;

  const where = (re) => (re.test(head) ? "head" : re.test(body) ? "BODY" : null);

  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  const jsonLd = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => {
    try {
      const parsed = JSON.parse(m[1].trim());
      const types = [];
      const collect = (o) => {
        if (!o || typeof o !== "object") return;
        if (Array.isArray(o)) return o.forEach(collect);
        if (o["@type"]) types.push(Array.isArray(o["@type"]) ? o["@type"].join("+") : o["@type"]);
        if (o["@graph"]) collect(o["@graph"]);
      };
      collect(parsed);
      return { ok: true, types };
    } catch (e) {
      return { ok: false, error: String(e.message || e) };
    }
  });

  return {
    title: firstMatch(titleRe, html),
    titleIn: where(titleRe),
    canonical: firstMatch(canonHrefRe, html),
    canonicalIn: where(canonRe),
    robots: firstMatch(robotsRe, html),
    robotsIn: where(robotsRe),
    h1Count: h1s,
    lang: firstMatch(/<html[^>]+lang=["']([^"']+)["']/i, html),
    viewport: /<meta[^>]+name=["']viewport["']/i.test(html),
    ogTitle: firstMatch(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i, html),
    ogImage: firstMatch(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i, html),
    jsonLd,
  };
}

const results = [];
for (const url of urls) {
  const { chain, final, body, error } = await fetchChain(url);
  const a = final && body ? analyze(body) : null;
  results.push({ url, crawler, chain, final, error, analysis: a });
}

if (asJson) {
  console.log(JSON.stringify(results, null, 2));
  process.exit(0);
}

const flag = (cond, bad, good) => (cond ? `⚠️  ${bad}` : `ok  ${good}`);
for (const r of results) {
  console.log("\n" + "=".repeat(70));
  console.log(`URL: ${r.url}   [crawler: ${r.crawler}]`);
  if (r.error) { console.log(`  FETCH ERROR: ${r.error}`); continue; }
  const hops = r.chain.map((c) => `${c.status}${c.location ? " → " + c.location : ""}`);
  console.log(`  Status chain: ${hops.join("  |  ")}`);
  if (r.final) {
    console.log(`  Final: ${r.final.status} ${r.final.contentType}${r.final.xRobots ? "  x-robots-tag: " + r.final.xRobots : ""}`);
  }
  const a = r.analysis;
  if (!a) { console.log("  (no HTML body to analyze)"); continue; }
  console.log(`  title [${a.titleIn || "MISSING"}]: ${a.title || "—"}`);
  console.log(`  ${flag(a.canonicalIn === "BODY", `canonical in <BODY> — Googlebot will IGNORE it (Next.js htmlLimitedBots?)`, `canonical in <head>: ${a.canonical || "—"}`)}`);
  console.log(`  ${flag(a.titleIn === "BODY", "title in <BODY> — not counted", "title placement")}`);
  console.log(`  robots [${a.robotsIn || "none"}]: ${a.robots || "(default index,follow)"}`);
  console.log(`  ${flag(a.h1Count !== 1, `H1 count = ${a.h1Count} (want exactly 1)`, `H1 count = 1`)}`);
  console.log(`  lang: ${a.lang || "⚠️  missing"}   viewport: ${a.viewport ? "ok" : "⚠️  missing"}`);
  console.log(`  og:image: ${a.ogImage || "⚠️  missing"}`);
  if (a.jsonLd.length) {
    for (const j of a.jsonLd) console.log(`  JSON-LD: ${j.ok ? j.types.join(", ") : "⚠️  INVALID — " + j.error}`);
  } else {
    console.log("  JSON-LD: ⚠️  none");
  }
}
console.log("\n" + "=".repeat(70));
console.log("Tip: run again with --crawler googlebot and compare. If canonical/title");
console.log("move to <BODY> for googlebot but not browser, that's your indexing bug.");
