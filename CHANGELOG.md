# Changelog

All notable changes to the `firdavs-hasan-seo` plugin are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/), and the
project uses [Semantic Versioning](https://semver.org/).

## [1.1.4] — 2026-12-11

### Changed
- Reworded the one remaining avoidable `schema.org` mention in `seo-meta/SKILL.md`
  to "structured-data types". The only web addresses now left in any skill file
  are the mandatory `schema.org` identifiers inside the JSON-LD templates.

## [1.1.3] — 2026-12-11

### Changed
- Removed non-essential web addresses and shell/command snippets from the skill
  files for Claude plugin directory compliance: the `seo-audit` method is now
  pure prose (no embedded script, no example User-Agent URLs, no curl); example
  site URLs in JSON-LD and llms.txt templates use a `{{SITE}}` placeholder;
  install/validation commands live only in the top-level README. The required
  `schema.org` structured-data identifiers remain — they are the mandatory
  vocabulary for JSON-LD and cannot be removed without breaking the feature.

## [1.1.2] — 2026-12-08

### Removed
- `.claude-plugin/icon.png` — the Claude plugin directory refuses binary
  images/fonts it can't scan. The repo is now text-only (`.md` + `.json`); the
  listing icon is set through the developer portal instead of committed.

## [1.1.1] — 2026-12-08

### Changed
- **seo-audit:** replaced the bundled `scripts/audit.mjs` executable with
  `references/audit-method.md` — the same fetch-and-extract method plus a
  ready-to-run checker you save locally. Skills now ship as instructions only
  (no executable files), so the plugin is accepted by the Claude plugin
  directory for non-verified authors. No capability lost — Claude performs or
  runs the check itself.
- **seo-sitemap:** reworded the pagination verification steps to plain,
  non-piped checks (removed a shell pattern flagged as download-and-run).

### Added
- Plugin icon (`.claude-plugin/icon.png`).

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

[1.1.2]: https://github.com/FirdavsCoder/firdavs-hasan-seo/releases/tag/v1.1.2
[1.1.1]: https://github.com/FirdavsCoder/firdavs-hasan-seo/releases/tag/v1.1.1
[1.1.0]: https://github.com/FirdavsCoder/firdavs-hasan-seo/releases/tag/v1.1.0
[1.0.0]: https://github.com/FirdavsCoder/firdavs-hasan-seo/releases/tag/v1.0.0
