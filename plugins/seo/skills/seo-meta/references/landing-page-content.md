# Landing-page SEO content (brand / category / collection pages)

How to turn thin listing pages (a bare product grid under a brand or category)
into pages that actually rank and get clicked — without shipping keyword spam or
false claims. Battle-tested on a large storefront's /brands/* and /catalog/*.

## The problem
A brand page that is just `<h1>Nike</h1>` + a product grid is **thin content**.
It has nothing to rank for beyond the bare brand name — and bare brand names are
the worst query class you can win (see "Titles that earn clicks" below).

## The content block pattern
On the page, add a text block with:
- A **keyword H1** with a local + intent qualifier (not the bare entity).
- **150–300 words** of genuine intro prose about the brand/category.
- A **4–6 question FAQ** answering what buyers actually ask.
- **One `FAQPage`** + **one `BreadcrumbList`** JSON-LD block.

Placement: bottom of the page, collapsible ("Show more"), but the **full text
must be in the SSR HTML** (not injected after a click) so crawlers and AI see it.

### Gate it hard (the part people get wrong)
Emit the keyword content ONLY when ALL are true:
- the page is **indexable** (not noindex),
- it is **page 1** (not `?page=2…`),
- it is **unrefined** (no filter/sort/search params applied),
- the content for this slug **actually exists** (is filled in).

If a slug is unfilled, render a **neutral templated fallback** (generic FAQ, no
intro, no brand/category-specific keywords). Never let an empty or placeholder
page emit keyword artifacts or a FAQPage — that creates thin/spam pages at scale.
If the data source (API) is down, **fail closed on the keyword content**: show
nothing brand-specific rather than a half-built keyword page. (This is the
opposite of the robots rule, where you fail *open* to indexable — here the risk
is emitting spam, so the safe default is "emit nothing".)

## Titles that earn clicks (the CTR lesson)
Real 28-day Search Console data: **bare entity names** ("Nike", "Zara") pull
huge impressions and **near-0% CTR** — you rank but nobody clicks, because the
query behind a bare brand is usually navigational (they want the brand's own
official site) or informational. The **local + intent** variants ("nike tashkent", "купить nike
узбекистан") convert at **10–48% CTR**.

So title and H1 templates should carry a geo + intent qualifier:
- `{Brand} — buy original in {Country}` / `{Brand} в Ташкенте — оригинал`
- `{Category} in {City} — {intent}`

Measure it: in GSC, compare CTR of the bare-entity query vs the local-qualifier
query for the same page. Write titles toward the queries that click.

## Category-appropriate FAQ (don't boilerplate)
Match the FAQ to what the page actually sells:
- Jewelry → **ring/size guidance for jewelry**, not a shoe size chart.
- Watches / bags / lifestyle → returns + authenticity relevant to that category,
  not sneaker sizing.
- Apparel vs footwear → different sizing answers.
Shipping a sneaker FAQ on a watch page is both wrong and a quality signal to
Google that the content is templated filler.

## Truthfulness filter (single source of truth)
Keep ONE list/regex of forbidden claims (things the business doesn't actually
offer: "in stock today", "same-day pickup", unsupported discount percentages,
payment methods you don't take). Run **both** the generated copy **and any
hand-written/visible FAQ** through that one filter before it ships. One source
means a claim can't slip in through a channel you forgot.
- Example: a storefront that ships on-order (not from local stock) must say
  "под заказ / on order", never "в наличии / in stock". Remove the stock claim
  from meta descriptions too, not just the body.
- A claim that's legitimate site-wide (e.g. "we accept Uzcard" in the global
  payment FAQ) but forbidden in brand copy belongs in a **scoped** lint, not the
  global forbidden list — don't over-block.

## Governance: approve before publish
Editorial SEO copy should be **approved by a human** before it goes live. A
server-side `approved` flag that gates whether the text reaches the page works
well: draft copy seeds unapproved, a stakeholder approves it, only then does it
render. Don't auto-publish AI-written landing copy to a live site.

## Internal links from the content
Link only to **known-indexable, 200, canonical** targets — see the soft-404 /
link-registry rule in `seo-sitemap`. Never build these links from computed or
translated slugs; use a frozen registry and a pure `buildLinks(key)` function,
and guard it with a test that every emitted href is in the registry.
