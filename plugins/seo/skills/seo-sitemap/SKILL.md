---
name: seo-sitemap
description: >-
  Design and fix XML sitemaps, robots.txt, and the canonical/pagination rules
  that decide which URLs get crawled and indexed. Use this WHENEVER the user
  wants to "build a sitemap", "my sitemap is broken / empty / stale", "fix
  robots.txt", "handle pagination for SEO", "?page=2 canonical", "paginated
  pages duplicate", "param / filter URLs", "sitemap index / sharding", "lastmod
  is wrong", or has a large catalog whose URLs aren't getting indexed. Covers
  typed/sharded sitemaps at scale and the Next.js 15 `generateSitemaps` traps.
---

# seo-sitemap

Tell crawlers exactly which URLs matter, keep junk out, and make pagination and
filters stop fighting your canonical.

## When to use

Anything about sitemap.xml, robots.txt, or how param/paginated/filter URLs
should behave for crawlers. For the per-page canonical/robots *tag*, that's
`seo-meta`; this skill owns the *policy* and the sitemap/robots *files*.

## Sitemap rules

1. **Only list URLs that are 200, indexable, self-canonical, and worth
   crawling.** No redirects, no noindex, no param variants, no priceless/empty
   pages. A sitemap full of junk burns crawl budget and teaches Google to
   distrust it.

2. **Real `lastmod`.** `lastmod` must reflect when the content actually changed
   (e.g. `MAX(updated_at, price_updated_at)` per item). Stamping build time on
   every URL is worse than omitting `lastmod` — it trains Google to ignore it.
   Static pages may use build time; list pages often omit lastmod rather than lie.

3. **Shard at scale.** ≤ 50,000 URLs and ≤ ~50 MB per file. Over that, use a
   **sitemap index** pointing at typed shards: `static.xml`, `brands.xml`,
   `categories.xml`, `products-1.xml … products-N.xml`. Typed shards make it
   obvious in GSC which class of URL has coverage problems.

4. **Drop `changefreq`/`priority`** — Google ignores them. Don't spend effort there.

5. **Friendly URLs only.** Sitemap the canonical pretty path
   (`/catalog/shoes`), never the internal query form (`/catalog?x=y`).

## robots.txt rules

- Production `robots.txt` must **not** be `Disallow: /`. That staging default
  leaking to prod de-indexes the whole site. (A dev/staging host SHOULD serve
  `Disallow: /` — just never the production host.)
- Point to the sitemap with a `Sitemap:` line giving the absolute URL of your
  sitemap index.
- Disallow genuinely useless crawl traps (internal search, cart, checkout,
  infinite filter combinations) — but prefer canonical consolidation over
  blocking when the page has link equity.
- Don't `Disallow` a URL you also want `noindex`'d — if it's blocked, Google
  can't see the noindex. Allow + noindex, or disallow, not both.

## Catch-all routes & internal links (the soft-404 factory)

A catch-all route (`/catalog/[...path]`, `/[...slug]`) that renders a 200 for
**any** path is a soft-404 factory: every garbage or mistyped URL returns 200,
self-canonical, and indexable. Crawlers (and your own bad internal links) then
mint infinite fake indexable URLs, and Google learns to distrust the whole
section. This bit a real storefront hard — translated/transliterated slugs
(`/catalog/odezhda`, `/catalog/sumki`) all resolved 200+index, but only the
canonical English roots (`/catalog/shoes|clothing|accessories`) were real.

Two defenses, use both:

1. **Unknown paths must not be indexable 200.** Make an unrecognized catch-all
   path a real 404 (or at least `noindex`). Only the canonical path form is
   indexable; aliases/translit forms 301 to it or 404.
2. **Build internal links from a frozen registry, never from computed slugs.**
   Keep an explicit `SEO_LINKS` registry of known-good, indexable, 200 targets
   and a pure `buildLinks(key)` function. Never `slugify(name)` or translate a
   label into a URL at render time — that's how you ship links to pages that
   don't exist. Guard it with a test: every href the code can emit must be in
   the registry (a mutation test catches drift).

Orphan pages (0 internal links) barely rank; junk links (to soft-404s) poison
trust. Link deliberately, from a registry, to canonical targets only.

## Canonical & pagination policy (the hard part)

Decide these once, apply across templates. Defaults that survived a real audit:

- **`?page=1`** → **301** to the clean URL (no page param). One canonical home
  for page 1.
- **`?page=N` (N≥2)** → **self-referential canonical** (`.../?page=2` canonicals
  to itself), `index,follow`, and its item set must NOT overlap page 1. Titles
  get a "— page N" suffix; intro/boilerplate text is hidden on N≥2 to avoid
  duplicate bodies.
- **Past the last page** (`?page=99999`) → a **real 404**, not a 200 with an
  empty list. (In Next.js, a middleware rewrite or `notFound()` gives a true 404
  status even if the body streams on the client.)
- **Filter/sort params** (color, size, sort) → **canonical to the clean URL**,
  no noindex (let canonical consolidate). Keep tracking params (utm, gclid,
  fbclid) from being treated as "filters" that fork the page.
- **On-site search** (`?search=`) → `noindex,follow`, and canonical to the clean
  search path (or self). Don't sitemap it.
- **Single-filter vs dedicated page**: a brand filter should not 301-jump to the
  brand's own page (keeps catalog filtering predictable) — use a stable filter
  key so one brand selected still reads as a filtered catalog URL, while real
  old external `?brandName=` links 301 to the canonical brand page.

See `references/pagination-canonical.md` for the full decision table and the
verification commands.

## Next.js 15 `generateSitemaps` traps (read if the stack is Next App Router)

- With `generateSitemaps`, Next serves shards at `/sitemap/0.xml`,
  `/sitemap/1.xml`… and **`/sitemap.xml` itself returns 404**. Plan for it:
  expose a real index route and 308-redirect `/sitemap.xml` → the index.
- A common robust pattern: delete `app/sitemap.ts`, add
  `app/sitemap/[file]/route.ts` serving `static.xml / brands.xml /
  categories.xml / products-<n>.xml`, make `/sitemap-index.xml` force-dynamic so
  the index and shards come from the same cache snapshot, and 308
  `/sitemap.xml` → `/sitemap-index.xml`.
- The shard **count** can freeze at build time if derived statically — make the
  index revalidate so it self-heals as the catalog grows.
- Cache the expensive crawl (the DB query behind the sitemap) on `globalThis`,
  not a module closure — route chunks and instrumentation are separate bundles,
  so a module-level cache runs the query twice. Warm it in `instrumentation.ts`.

## Workflow

1. Fetch the current sitemap/robots and spot-check with `seo-audit`
   (status, URL count, sample 200/indexable).
2. Decide the canonical/pagination policy from the table; apply per template.
3. Build/repair the sitemap (typed + index if large; real lastmod).
4. Fix robots.txt (prod not `Disallow: /`; sitemap line; sane disallows).
5. Verify: see the three pagination checks in `references/pagination-canonical.md`.

## Bundled resources

- `references/pagination-canonical.md` — full decision table + verification
  commands for page=1 301, page=N self-canonical, past-end 404, param handling.
