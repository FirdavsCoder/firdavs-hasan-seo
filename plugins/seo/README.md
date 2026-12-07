# firdavs-hasan-seo

Technical SEO & GEO toolkit for Claude Code — four skills that encode real,
battle-tested practice from running SEO on a ~500,000-page Next.js 15 storefront
(pont.uz).

## Skills

| Skill | Invoke | What it does |
|---|---|---|
| **seo-audit** | `firdavs-hasan-seo:seo-audit` | Fetch the real HTML a crawler sees and diagnose indexing problems — head-vs-body metadata, status codes, canonical, H1, JSON-LD, sitemap health. Includes the exact fetch-and-extract method (with a ready-to-run checker you can save locally) and a Google Search Console decoder. |
| **seo-meta** | `firdavs-hasan-seo:seo-meta` | Write correct title/canonical/robots/OG and JSON-LD structured data (Product, Organization, WebSite, Breadcrumb, FAQ). Ready-to-fill templates + the validity rules Google enforces. |
| **seo-sitemap** | `firdavs-hasan-seo:seo-sitemap` | Typed/sharded sitemaps with real `lastmod`, robots.txt policy, and the full canonical/pagination decision table (page=1 → 301, page=N self-canonical, past-end 404, filter/param handling). |
| **seo-geo** | `firdavs-hasan-seo:seo-geo` | Generative Engine Optimization — get cited by ChatGPT, Perplexity, Google AI Overviews and Claude. llms.txt, quotable content, off-site corroboration, and a strict truthfulness rule. |

## Why these exist

Each skill carries gotchas that cost real debugging time, including:

- **Next.js 13–15 streaming metadata** puts canonical/robots/title in `<body>`
  for Googlebot unless you add it to `htmlLimitedBots` in `next.config.ts` — a
  silent, sitewide indexing killer.
- **Next 15 `generateSitemaps`** makes `/sitemap.xml` return 404; you need a real
  index route + a 308 redirect, and a `globalThis` cache so the crawl query
  doesn't run twice.
- **GSC merchant-listing** rejections for incomplete return/shipping policy and
  dirty `sku` values, with the exact fields Google wants.
- **Pagination canonical rules** that stop `?page=N` and filter URLs from
  forking your canonical.

## Typical flow

1. `seo-audit` — find what's actually wrong (always start here).
2. `seo-meta` / `seo-sitemap` — apply the fix for the finding.
3. `seo-geo` — once crawlable and trusted, make AI search cite you.

Author: Firdavs Hasan.
