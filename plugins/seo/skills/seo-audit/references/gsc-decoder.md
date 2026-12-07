# Google Search Console decoder

GSC's wording rarely names the real cause. Map the complaint → cause → fix skill.

## Indexing report

**"Duplicate without user-selected canonical"**
- Cause: Google couldn't find your canonical in `<head>` (often in `<body>` for
  Googlebot — the Next.js streaming-metadata bug), or several URLs point at each
  other, or canonical points at a non-200/noindex URL.
- Fix: `seo-audit` (confirm head vs body) → `seo-meta` (emit one correct canonical).

**"Alternate page with proper canonical tag"**
- Cause: usually fine — Google picked your declared canonical. Only a problem if
  the *wrong* URL was chosen as canonical.
- Fix: verify the canonical target is the one you want indexed.

**"Crawled — currently not indexed"**
- Cause: thin/duplicate/low-value content, or crawl budget spent on junk param
  URLs. Not a tag problem — a quality/architecture problem.
- Fix: `seo-sitemap` (stop sitemapping junk, canonicalize params), improve the
  page, add internal links (orphan pages land here).

**"Discovered — currently not indexed"**
- Cause: Google knows the URL but hasn't crawled it — crawl budget / site too
  large / weak internal linking.
- Fix: `seo-sitemap` (clean sitemap with real lastmod), internal links, reduce
  low-value URL explosion.

**"Excluded by 'noindex' tag"**
- Cause: a `noindex` is present. Intended (filters, search results, empty feeds)
  or a bug (noindex leaking onto real pages, often an error state defaulting to
  noindex).
- Fix: `seo-audit` to find which URLs; make error/empty states **fail-open**
  (never emit noindex on a fetch error).

**"Page with redirect" / "Soft 404"**
- Cause: redirect where a 200 is expected, or a "not found" page returning 200.
- Fix: correct status codes (`seo-sitemap` covers pagination 404s and ?page=1
  301s; detail pages must return a real 404 via framework notFound()).

**"Blocked by robots.txt"**
- Cause: `robots.txt` disallows a URL you want indexed — classic is production
  still serving the staging `Disallow: /`.
- Fix: `seo-sitemap` (robots.txt policy).

## Merchant listings / Products (Rich Results)

**"Missing field 'hasMerchantReturnPolicy'" / "shippingDetails"**
- Cause: Product offer lacks return/shipping structured data, OR old pages
  cached before the fix — check the live page first; if current pages are clean,
  it's stale crawl → just hit "Validate fix".
- Fix: `seo-meta` (complete Offer with merchantReturnPolicy + shippingDetails).

**"Invalid value in field 'returnMethod' / 'returnFees'"**
- Cause: `hasMerchantReturnPolicy` present but incomplete. Google wants
  `returnMethod` (e.g. ReturnByMail), `returnFees` (e.g. FreeReturn or a cost),
  `merchantReturnDays`, and a `description`.
- Fix: `seo-meta` (full return-policy block).

**"Invalid value in field 'sku'"**
- Cause: sku has a space or is too long (some upstream article/ID fields are
  dirty). Google rejects it.
- Fix: `seo-meta` — sanitize sku: if it contains whitespace or exceeds the limit,
  fall back to the stable product id; variant sku = the clean variant id.

## Experience / other

**"Indexing video" problems / "host overloaded"**
- Cause: many heavy `<video>`/poster assets force-loaded in SSR, or an asset host
  that returns `x-robots-tag: noindex` on every file (Google can't fetch the
  thumbnail). The crawler sees the host as overloaded.
- Fix: load media on hover/interaction only; serve posters through the
  framework's image optimizer (WebP); don't add VideoObject for decorative clips.

**Desktop vs mobile position gap**
- Cause: if the HTML is identical, the gap is query-mix / SERP-feature driven,
  not a crawl bug. Don't chase a phantom technical fix.
- Fix: none technical — it's a ranking/content question.

## FALSE ALARMS — verify before you "fix" (this saves days)

GSC and generic SEO tools throw confident warnings that are often wrong or
already fixed. Confirm against the **live page as Googlebot** before changing
anything. The usual false positives:

- **"Canonical in `<body>`, Google ignores it"** — only true if it's in `<body>`
  for **Googlebot**. SSR/streaming frameworks legitimately flush metadata after
  `<body>` opens for a normal **browser** UA; that's fine. Always fetch once as
  Googlebot (see `audit-method.md`) AND once as a plain browser, and compare. If
  the canonical is in `<head>` for Googlebot, there is no bug — a tool that
  sniffed a browser is lying to you.
- **Large "Duplicate / no canonical" counts** — GSC numbers lag crawling by days
  to weeks. A big duplicate count right after you shipped a fix almost always
  reflects **pre-fix crawls**. Check a sample of the actual URLs live as
  Googlebot; if they're clean now, it's stale → just hit "Validate fix", change
  no code.
- **"Performance is why we rank lower on desktop/mobile"** — usually NOT the
  cause. If Core Web Vitals already pass (LCP/CLS/TBT green), the bot HTML equals
  the browser HTML (no UA sniffing / matchMedia-gated content), and the page
  shows at least as much text/links as the better-ranking variant, then the
  lever is **query mix / SERP features / internal links / content**, not CWV.
  Don't rebuild your images chasing a position gap performance didn't cause.
- **A soft-404 that is `noindex`** — a page that returns 200 but is marked
  `noindex,nofollow` won't get indexed anyway, so it's low-risk. Prefer a true
  404, but a noindexed soft-404 is far less harmful than an **indexable** one
  (the dangerous kind is a catch-all that returns 200 + self-canonical + index
  for garbage URLs — see `seo-sitemap` soft-404/link-registry rule).

Rule of thumb: **reproduce the problem on the live URL as a bot first.** If you
can't reproduce it, it's stale or a tool artifact — don't spend a release on it.

## Workflow note
After deploying a fix, the page cache in GSC is stale. The user clicks
**"Validate fix"** in GSC — that's their action, not something code can trigger.
Old errors on pages crawled before the fix date clear on the next crawl.
