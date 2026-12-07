# Technical SEO checklist

Run top to bottom per template (home, detail/product, listing/category, tag/brand).
Each line: what to verify → why it matters.

## Crawlability & indexing (the killers)
- [ ] `<title>`, canonical, and robots meta are in `<head>` **for Googlebot**, not `<body>`. (Next.js App Router: `htmlLimitedBots` in `next.config.ts`.)
- [ ] Page returns the right status: 200 for real pages, real **404** for missing (not soft-404 returning 200), **301** (not 302) for permanent moves.
- [ ] No redirect chains or loops. Canonical never points at a URL that redirects or is noindex.
- [ ] `robots` meta and `robots.txt` agree. A URL is never both in the sitemap and blocked/noindexed.
- [ ] No `x-robots-tag: noindex` HTTP header sneaking in (CDNs, asset hosts, staging configs do this).

## Canonical & duplicates
- [ ] Every indexable page has exactly one self-referential canonical (absolute URL, correct host, no stray params).
- [ ] Filter/sort/pagination param URLs resolve canonicalization sanely (see `seo-sitemap` rules): they do not each claim to be canonical masters.
- [ ] One host only: www vs non-www (and http vs https) 301 to the single canonical host.
- [ ] Trailing-slash policy is consistent and enforced with 301, not duplicated.

## On-page
- [ ] Exactly **one** `<h1>` per page, describing that page (not the site name).
- [ ] `<title>` unique per page, ~50–60 chars, primary keyword front-loaded.
- [ ] Meta description unique, ~140–160 chars, compelling (CTR, not ranking).
- [ ] `<html lang>` set and correct.
- [ ] Headings nest logically (no h1→h3 skips, no multiple h1).

## Social / sharing
- [ ] `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `og:type` present.
- [ ] `twitter:card` = `summary_large_image` where an image exists.
- [ ] A sane **default** og:image exists so pages without a specific image still render a card.

## Structured data (hand to seo-meta)
- [ ] JSON-LD present and **valid JSON** (the audit script flags parse errors).
- [ ] Right `@type` per template: Product on detail, BreadcrumbList on nested pages, Organization + WebSite sitewide, FAQPage on help/FAQ.
- [ ] Product offers carry price + currency + availability; return/shipping policy fields complete (GSC merchant-listing).
- [ ] `sku`/`gtin` valid: no leading/trailing spaces, within length limits.

## Sitemaps & robots (hand to seo-sitemap)
- [ ] `/sitemap.xml` (or an index) exists, returns 200/redirects cleanly, lists only indexable, canonical, 200 URLs.
- [ ] `lastmod` is real (reflects content change), not the build time on every URL.
- [ ] `robots.txt` present, not accidentally `Disallow: /` in production (common staging leak).
- [ ] Sitemap URL count ≤ 50,000 per file and ≤ ~50 MB; sharded via an index if larger.

## Performance & mobile (Core Web Vitals)
- [ ] Mobile and desktop HTML are equivalent (no bot-only or mobile-only content gaps).
- [ ] Images lazy/responsive; no giant above-the-fold payloads; heavy media (video) not force-loaded.
- [ ] LCP element is server-rendered, not injected late by JS.

## Internal linking
- [ ] Important pages are reachable by real `<a href>` links in the server HTML (not click-only JS). Orphan pages (0 internal links) barely rank.
- [ ] Breadcrumb links point at indexable canonical URLs, not noindexed param pages.
- [ ] No internal links to computed/translit slugs that hit a catch-all soft-404 (test a garbage path like `/catalog/zzz` — if it returns 200+indexable, you have a soft-404 factory; see `seo-sitemap`).

## GEO / AI search (hand to seo-geo)
- [ ] `/llms.txt` present and truthful.
- [ ] Claims on the page (locations, guarantees, stock) are things the business actually offers.
