---
name: seo-meta
description: >-
  Write correct, deduplicated page metadata and JSON-LD structured data —
  title, description, canonical, robots, Open Graph / Twitter, and structured-data
  types (Product, Organization, WebSite, BreadcrumbList, FAQPage, ItemList). Use this
  WHENEVER the user wants to "add meta tags", "fix my title/description", "add
  structured data / JSON-LD / schema", "get rich results / merchant listings",
  "fix og:image / social preview", "canonical tag", "robots meta", "write
  brand/category/landing-page SEO text", "pages get impressions but no clicks /
  low CTR", "fix thin content", or implement the fixes seo-audit surfaced.
  Covers the Next.js App Router `generateMetadata` + streaming-metadata gotchas
  that silently break indexing, plus landing-page content and titles that click.
---

# seo-meta

Emit the head signals a crawler trusts, and the structured data that earns rich
results — without the dedup and framework traps that quietly sink them.

## When to use

The user is implementing or fixing the per-page `<head>` (titles, canonical,
robots, OG) or JSON-LD structured data. If they first need to know *what* is
wrong, run `seo-audit`. Sitemaps/robots.txt/pagination live in `seo-sitemap`.

## The non-negotiables

1. **One H1, one canonical, one title per page.** The canonical is absolute,
   on the canonical host, self-referential for indexable pages. The H1 describes
   the page, not the site.

2. **Robots policy is deliberate per template.** Decide index vs noindex for
   each page type and never let an error state flip it. Defaults that work:
   - Real content (home, product with price, category): `index,follow`.
   - On-site search results: `noindex,follow`.
   - Filter/sort param pages: **canonical to the clean URL**, drop the noindex
     (let canonical consolidate; noindex+canonical together confuses Google).
   - Priceless / out-of-stock-forever / empty-feed pages: `noindex,follow`.
   - **Fail open:** a fetch/render error must NEVER emit `noindex`. Default to
     indexable on error; only noindex when you positively know the page is empty.

3. **A default og:image.** 1200×630. Pages without a specific image still need a
   card. Per-template override: product = product image, brand = logo card.

4. **Dedup titles.** Don't repeat the brand/site in both the H1 and every field.
   Normalize messy source names (CJK-only names, duplicated brand tokens like
   "Jordan Air Jordan", stray article codes in the title) before they ship.

5. **Titles carry a local + intent qualifier, not the bare entity.** Real
   Search Console data: bare entity titles ("Nike", "Zara") get huge impressions
   and near-0% CTR; "+city / +country / buy / original" variants click at
   10–48%. Template titles/H1 toward the query that actually converts. Full
   lesson + the landing-page content pattern (thin brand/category pages → H1 +
   intro + FAQ + JSON-LD, with gating, governance and a truthfulness filter) is
   in `references/landing-page-content.md` — read it before writing brand,
   category or collection landing metadata.

## Next.js App Router traps (read if the stack is Next 13–15)

- **Streaming metadata → `<body>` for Googlebot.** Next flushes
  `generateMetadata` output late for bots not on React's `htmlLimitedBots`
  allowlist. Googlebot is **not** on it by default, so canonical/robots/title
  land in `<body>` and Google ignores them. Add Googlebot (and other crawlers
  you care about) to `htmlLimitedBots` in `next.config.ts`. This is the single
  highest-impact head fix on App Router. Verify by auditing the page as
  Googlebot with `seo-audit`.
- Use the `metadata` export / `generateMetadata` — do not hand-write `<head>`
  tags in the body of a component; they won't be hoisted reliably.
- `alternates.canonical` sets the canonical; `robots` sets the robots meta. Keep
  them in metadata, not JSX.
- JSON-LD goes in a `<script type="application/ld+json">`; render it in the
  layout/page with the JSON stringified and injected safely (escape `<`).

## Workflow

1. Identify the template(s) in play and look at the current output with
   `seo-audit` so you fix the real gap.
2. Set title/description/canonical/robots/OG per the non-negotiables above.
3. Add JSON-LD from `references/jsonld-templates.md` — copy the matching block,
   fill real values, keep it valid JSON. Validate mentally against the rules in
   `references/structured-data-rules.md` (especially Product offer / return /
   shipping / sku — the common GSC rejections).
4. Re-audit the live/preview page with `seo-audit` to confirm placement and
   validity before declaring done.

## Bundled resources

- `references/jsonld-templates.md` — ready-to-fill JSON-LD for Organization,
  WebSite (+SearchAction), Product (+AggregateOffer, return & shipping policy),
  BreadcrumbList, FAQPage, ItemList, OnlineStore.
- `references/structured-data-rules.md` — the validity rules Google enforces
  (merchant listings, sku sanitization, price visibility, when NOT to add a type).
- `references/landing-page-content.md` — turning thin brand/category/collection
  pages into ranking landing pages: the content block + FAQ pattern, titles that
  earn clicks, hard gating, category-appropriate FAQ, truthfulness filter, and
  human approval before publish.
