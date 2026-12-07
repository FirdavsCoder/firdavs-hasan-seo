---
name: seo-audit
description: >-
  Audit the real, live technical SEO of a web page or whole site — fetch the
  actual HTML a crawler sees and check title/canonical/robots placement, status
  codes, redirects, sitemap health, structured data, H1 count and Open Graph.
  Use this WHENEVER the user asks to "audit SEO", "check my SEO", "why isn't my
  page indexed", "why does Google Search Console say X", "is my canonical
  correct", "check indexing", "run an SEO check", or hands over a URL and asks
  what is wrong with it. Always run this before seo-meta / seo-sitemap fixes so
  you change the right thing. Especially important for Next.js / React / SSR
  apps, where metadata often renders in the wrong place for Googlebot.
---

# seo-audit

Diagnose what a crawler actually gets — not what the framework claims to send.

The golden rule of this skill: **fetch the page and read the bytes.** Never audit
SEO from the source code or from memory alone. The HTML a bot receives is the only
ground truth, and frameworks routinely lie about it.

## When to use

The user wants to know why a page isn't ranking/indexing, what Google Search
Console (GSC) is complaining about, or a general "is my SEO ok" check. If they
want to *fix* something specific, audit first, then hand the finding to
`seo-meta` (tags/JSON-LD), `seo-sitemap` (sitemaps/robots/pagination) or
`seo-geo` (AI search).

## Workflow

1. **Get the target.** A single URL, a list, or a base domain. If only a domain,
   audit: home, one product/detail page, one listing/category page, one brand/
   tag page. These four cover the usual templates.

2. **Fetch and extract the signals** — do this yourself with your own tools;
   `references/audit-method.md` gives the exact method (which headers/UAs to
   send, what to extract) and a ready-to-run checker you can save to a temp file
   and run locally if you want it mechanical. Fetch each URL **twice** — once as
   a normal browser, once as Googlebot — and record, per URL: final status +
   redirect chain, `<title>` and whether it is in `<head>` or `<body>`, canonical
   (head vs body), robots meta, H1 count, og:image/og:title, viewport, lang, and
   any JSON-LD blocks with their `@type`.

3. **Check the three killers first** (in order of damage):
   - **Metadata in `<body>` instead of `<head>`.** If `<title>`, canonical or
     robots render inside `<body>` for the default crawler, Google ignores them.
     This is the #1 silent SEO killer in **Next.js 13–15 App Router**: streaming
     metadata is flushed after `<body>` opens for bots not on React's
     `htmlLimitedBots` allowlist (Googlebot is NOT on it by default; Bingbot and
     Yandex are). Fix = add Googlebot to `htmlLimitedBots` in `next.config.ts`.
     This one setting can explain "canonical: none", mass duplicates, and param
     URLs being both indexed and noindexed at once in GSC.
   - **Wrong status codes.** Soft-404 (a "not found" page returning 200), 302
     where 301 is meant, redirect chains/loops, a canonical pointing at a
     redirect or a noindex page.
   - **Robots/canonical contradictions.** `noindex` plus a self-canonical;
     canonical to a different URL than the one indexed; `robots.txt` blocking a
     URL that is also in the sitemap.

4. **Then the rest** — run `references/checklist.md` top to bottom. It is the
   full list (one H1, correct lang, OG image 1200×630, mobile parity, internal
   links not orphaning pages, param handling, etc.).

5. **If the user pasted GSC complaints**, map each one with
   `references/gsc-decoder.md` — it translates GSC's wording ("Duplicate without
   user-selected canonical", "Crawled – currently not indexed", "Excluded by
   noindex tag", merchant-listing errors) into the actual cause and the skill
   that fixes it.

6. **Report** as a prioritized list: each finding = what's wrong → why it hurts →
   which skill/file fixes it → severity. Lead with the three killers. Do not
   dump raw HTML; dump the verdict.

## Hard rules

- Audit the page a **crawler** sees. Many SSR apps serve different HTML to bots
  (no cookies, no JS). Send a Googlebot User-Agent (see `references/audit-method.md`)
  and compare against a normal browser fetch when results look too good.
- One finding, one cause. "SEO is bad" is not a finding. "Canonical is in
  `<body>` on /product/* for Googlebot → add htmlLimitedBots" is a finding.
- Read-only. This skill never edits code. It produces the fix list; the fix
  skills (or the user's engineers) apply it.

## Bundled resources

- `references/audit-method.md` — exactly how to fetch (UAs, headers, redirect
  handling) and extract head-vs-body metadata, plus a zero-dependency Node (18+)
  checker you can save locally and run.
- `references/checklist.md` — the full technical-SEO checklist.
- `references/gsc-decoder.md` — Google Search Console error → real cause → fix.
