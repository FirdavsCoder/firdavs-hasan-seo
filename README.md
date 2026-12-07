# Firdavs Hasan — Claude Code plugins

[![Claude Code](https://img.shields.io/badge/Claude%20Code-plugin-6C3CE9)](https://docs.claude.com/en/docs/claude-code/plugins)
[![Skills](https://img.shields.io/badge/skills-4-brightgreen)](plugins/seo/skills)
[![Version](https://img.shields.io/badge/version-1.1.2-blue)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Stars](https://img.shields.io/github/stars/FirdavsCoder/firdavs-hasan-seo?style=social)](https://github.com/FirdavsCoder/firdavs-hasan-seo/stargazers)

A personal marketplace of Claude Code plugins. Practical, battle-tested tooling
for shipping real products.

## Plugins

### `firdavs-hasan-seo`
Technical SEO & GEO toolkit — four skills: **seo-audit**, **seo-meta**,
**seo-sitemap**, **seo-geo**. Built from real work on a ~500k-page Next.js 15
storefront. See [`plugins/seo/README.md`](plugins/seo/README.md).

## Why this plugin

Most SEO advice is generic checklists you already know. This plugin is the
opposite: it encodes the **specific traps that cost real debugging time** on a
live, ~500,000-page Next.js 15 storefront — the kind of thing you only learn by
shipping, breaking, and reading Google Search Console at 3am.

A few examples it will save you from:

- **The invisible indexing killer:** Next.js 13–15 App Router streams metadata
  into `<body>` for Googlebot (not on React's `htmlLimitedBots` allowlist), so
  your canonical/robots/title are silently ignored — while your browser shows
  them perfectly in `<head>`. One `next.config.ts` line fixes a sitewide outage.
- **The soft-404 factory:** a catch-all route that returns `200 + indexable` for
  *any* path (including mistyped/translated slugs) quietly mints infinite fake
  pages and poisons Google's trust in the whole section.
- **The CTR trap:** bare brand/entity titles pull huge impressions and ~0%
  clicks; adding a local + intent qualifier ("+city", "buy original") moves the
  same pages to 10–48% CTR.
- **False alarms:** half of what GSC and SEO tools flag is stale or wrong — the
  audit skill teaches you to reproduce it live as Googlebot before burning a
  release on a non-bug.

Each skill is **self-contained, runnable, and opinionated** — it tells you the
decision that worked, not ten options. Use it on any web/Next.js project; the
lessons generalize even though they were earned on one.

## See it work

Ask Claude to audit any URL — `seo-audit` fetches the real HTML a crawler sees
and reports what actually decides indexing (not what the framework claims). The
skill does the fetching with Claude's own tools; it also ships a ready-to-run
checker in `references/audit-method.md` you can save locally, e.g.:

```
$ node seo-audit-check.mjs --crawler googlebot https://pont.uz/

======================================================================
URL: https://pont.uz/   [crawler: googlebot]
  Status chain: 200
  Final: 200 text/html; charset=utf-8
  title [head]: Pont — оригинальная брендовая одежда и кроссовки в Ташкенте
  ok  canonical in <head>: https://pont.uz
  ok  title placement
  robots [none]: (default index,follow)
  ok  H1 count = 1
  lang: ru   viewport: ok
  og:image: https://pont.uz/og-default.png
  JSON-LD: OnlineStore
  JSON-LD: WebSite
  JSON-LD: FAQPage

Tip: run again with --crawler googlebot and compare. If canonical/title
move to <BODY> for googlebot but not browser, that's your indexing bug.
```

That one `⚠️ canonical in <BODY>` line — when it shows up only for Googlebot —
is the Next.js streaming-metadata bug that silently de-indexes whole sites. The
other three skills then fix whatever the audit finds.

## Install

This repo is both a Claude Code **marketplace** and the plugins inside it.

**From a local clone:**
```bash
claude plugin marketplace add /path/to/firdavs-hasan-seo
claude plugin install firdavs-hasan-seo@firdavs-hasan
```

**From GitHub (once pushed):**
```bash
claude plugin marketplace add <your-github-user>/firdavs-hasan-seo
claude plugin install firdavs-hasan-seo@firdavs-hasan
```

After installing, the skills are available in any project and trigger
automatically when relevant. You can also invoke them explicitly:
`/firdavs-hasan-seo:seo-audit`, `/firdavs-hasan-seo:seo-meta`,
`/firdavs-hasan-seo:seo-sitemap`, `/firdavs-hasan-seo:seo-geo`.

## Structure
```
firdavs-hasan-seo/
├── .claude-plugin/marketplace.json   # marketplace manifest
└── plugins/
    └── seo/                          # the firdavs-hasan-seo plugin
        ├── .claude-plugin/plugin.json
        └── skills/
            ├── seo-audit/            # SKILL.md + references/ (checklist, gsc-decoder, audit-method)
            ├── seo-meta/             # SKILL.md + references/
            ├── seo-sitemap/          # SKILL.md + references/
            └── seo-geo/              # SKILL.md + references/
```

## License
MIT — use, adapt, share.
