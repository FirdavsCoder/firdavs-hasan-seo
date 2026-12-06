# Firdavs Hasan — Claude Code plugins

A personal marketplace of Claude Code plugins. Practical, battle-tested tooling
for shipping real products.

## Plugins

### `firdavs-hasan-seo`
Technical SEO & GEO toolkit — four skills: **seo-audit**, **seo-meta**,
**seo-sitemap**, **seo-geo**. Built from real work on a ~500k-page Next.js 15
storefront. See [`plugins/seo/README.md`](plugins/seo/README.md).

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
            ├── seo-audit/            # SKILL.md + scripts/audit.mjs + references/
            ├── seo-meta/             # SKILL.md + references/
            ├── seo-sitemap/          # SKILL.md + references/
            └── seo-geo/              # SKILL.md + references/
```

## License
MIT — use, adapt, share.
