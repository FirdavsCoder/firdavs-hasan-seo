# Structured-data validity rules

The rules Google actually enforces (learned from GSC rejections on a large
product catalog). Break one and the rich result silently drops.

## Product / merchant listings
- **Price must be visible to the user** on the page, not only in JSON-LD. If the
  price is hidden behind an action or unknown, do NOT emit a priced Offer —
  either omit `offers` or show "Price on request" and skip the price. A JSON-LD
  price with no visible price is a violation.
- **Emit Product JSON-LD only on pages with a real, priced product.** Priceless
  pages get no Offer (and are usually `noindex,follow`).
- `hasMerchantReturnPolicy` must be complete: `applicableCountry`,
  `returnPolicyCategory`, `merchantReturnDays`, `returnMethod`, `returnFees`.
  Partial blocks are rejected with "Invalid value in field 'returnFees'" etc.
- `shippingDetails` needs `shippingRate` + `shippingDestination`; add
  `deliveryTime` to avoid "missing field" warnings.
- Every `Offer` on the page must carry the return + shipping blocks (including
  variant offers under `hasVariant`), or GSC flags the ones that lack them.

## sku / gtin sanitization
- `sku` must have **no leading/trailing (or internal, for most consumers)
  whitespace** and stay within length limits (~ keep ≤ 50 chars). Upstream
  article codes are often dirty.
- Rule that works: if the source sku contains whitespace OR exceeds the length
  limit, fall back to your stable internal product id. Variant sku = the clean
  variant id. Never ship a raw dirty code.

## availability & condition
- `availability`: `InStock`, `OutOfStock`, `PreOrder` — match reality.
- `itemCondition`: `NewCondition` for new goods. Don't omit on marketplaces.

## When NOT to add a type
- **No VideoObject for decorative, muted, autoplay clips** — you don't want them
  in video search and they trigger "indexing video" host-load problems.
- **No FAQPage unless the Q&A is genuinely visible** on the page.
- **No Review/AggregateRating unless real, first-party reviews** are shown.
  Fabricated ratings are a manual-action risk.
- **No fake LocalBusiness / address** if you have no physical location. AI search
  and Google will repeat the false claim. (See `seo-geo`.)

## General
- Valid JSON only — a single trailing comma kills the whole block. The
  `seo-audit` script flags parse failures; also test at
  search.google.com/test/rich-results.
- Absolute URLs everywhere (`item`, `url`, `image`, `logo`).
- Keep JSON-LD values consistent with the visible page. Mismatch = "content
  mismatch" penalty, not a boost.
- Escape `<` as `<` when injecting JSON-LD into HTML to prevent breaking out
  of the `<script>` tag.
