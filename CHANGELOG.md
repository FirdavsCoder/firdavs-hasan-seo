# Changelog

All notable changes to the `firdavs-hasan-seo` plugin are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/), and the
project uses [Semantic Versioning](https://semver.org/).

## [1.1.0] — 2026-12-08

### Added
- **seo-meta:** `references/landing-page-content.md` — turning thin brand /
  category / collection pages into ranking landing pages: the content + FAQ
  block pattern, hard gating (indexable + page-1 + unrefined + filled),
  category-appropriate FAQ, a single-source truthfulness filter, and human
  approval before publish.
- **seo-meta:** "titles that earn clicks" guidance — bare entity titles pull
  huge impressions and ~0% CTR; local + intent qualifiers move the same pages to
  10–48% CTR.
- **seo-sitemap:** the catch-all soft-404 factory rule + the frozen
  internal-link registry pattern (never build links from computed/translit
  slugs).
- **seo-audit:** GSC false-alarm triage — canonical-in-`<body>` is intentional
  for browsers (only a bug for Googlebot), stale duplicate counts, and why
  performance is usually not the ranking cause. Plus a catch-all soft-404 check.

## [1.0.0] — 2026-12-06

### Added
- Initial release. Four skills:
  - **seo-audit** — fetch the real crawler HTML and diagnose indexing (head-vs-
    body metadata, status codes, canonical, H1, JSON-LD, sitemap health); bundles
    a zero-dependency Node checker (`scripts/audit.mjs`) and a Google Search
    Console decoder.
  - **seo-meta** — correct title / canonical / robots / Open Graph and JSON-LD
    structured data, with ready-to-fill templates and the validity rules Google
    enforces.
  - **seo-sitemap** — typed/sharded sitemaps with real `lastmod`, robots.txt
    policy, and the full canonical/pagination decision table.
  - **seo-geo** — Generative Engine Optimization: get cited by ChatGPT,
    Perplexity, Google AI Overviews and Claude; llms.txt, quotable content,
    off-site corroboration, and a strict truthfulness rule.
- Marketplace + plugin in one repository; MIT licensed.

[1.1.0]: https://github.com/FirdavsCoder/firdavs-hasan-seo/releases/tag/v1.1.0
[1.0.0]: https://github.com/FirdavsCoder/firdavs-hasan-seo/releases/tag/v1.0.0
