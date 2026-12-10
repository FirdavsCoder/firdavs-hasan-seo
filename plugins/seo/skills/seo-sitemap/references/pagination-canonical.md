# Pagination & canonical decision table

Apply per URL class. "canonical" = the `<link rel=canonical>` target.
"robots" = the robots meta. "sitemap?" = include in the XML sitemap.

| URL class | status | canonical | robots | sitemap? |
|---|---|---|---|---|
| Clean page 1 (`/brands/nike`) | 200 | self | index,follow | yes |
| `?page=1` | **301 → clean** | (n/a) | (n/a) | no |
| `?page=N` (N≥2) | 200 | **self** (`?page=N`) | index,follow | no |
| Past last page (`?page=99999`) | **404** | (n/a) | (n/a) | no |
| Filter/sort params (color/size/sort) | 200 | **clean URL** | index,follow | no |
| On-site search (`?search=`) | 200 | clean search path | **noindex,follow** | no |
| Tracking params (utm/gclid/fbclid) | 200 | **clean URL** | index,follow | no |
| Priceless / empty-feed page | 200 | self | **noindex,follow** | no |
| Old external param link (`?brandName=x`) | **301 → /brands/x** | (n/a) | (n/a) | no |

## Why these choices
- **page=1 → 301**: prevents `/x` and `/x?page=1` being two URLs for one page.
- **page=N self-canonical (NOT canonical→page 1)**: Google deprecated
  rel=prev/next and recommends each paginated page be its own canonical, as long
  as the content differs. So page 2 must show *different* items than page 1.
- **Past-end 404**: an empty "page 500" returning 200 is a soft-404 and a
  crawl-budget leak. Return a true 404 status.
- **Filters → canonical only (no noindex)**: noindex + canonical together sends
  mixed signals; canonical alone consolidates link equity to the clean URL.
- **Don't let tracking params fork the page**: treat utm/gclid/fbclid as
  non-identifying — same canonical as the clean URL, never a "filtered" variant.

## Verification (after deploy, on a real path)

Three checks must pass before shipping a pagination change. Fetch each URL and
read the response — the `seo-audit` skill's method (`audit-method.md`) covers how
to see status chains and canonicals.

1. **`?page=1` → a single 301 to the clean URL.** Fetch headers only for
   `/brands/nike?page=1` and confirm one `301` with `Location: /brands/nike`.
2. **`?page=2` → 200, self-canonical, different items.** Fetch `/brands/nike`
   and `/brands/nike?page=2`; the page-2 canonical should be `.../?page=2`, and
   its product set must differ from page 1.
3. **Past the last page → a real 404.** Fetch headers for `/brands/nike?page=99999`
   and confirm the HTTP status line is `404`.

On a large catalog this is where most "duplicate" and "crawled – not indexed"
GSC issues actually come from.

## Next.js note on the 404
The 404 *status* must be real even if the body renders on the client (streaming
root loading state). A middleware rewrite to a notFound route, or `notFound()`
in the route segment, gives the true status. Confirm with a headers-only request
(look at the HTTP status line), not just the rendered page.
