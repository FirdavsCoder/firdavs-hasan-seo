---
name: seo-geo
description: >-
  Optimize a site to be understood and CITED by AI search — ChatGPT, Perplexity,
  Google AI Overviews, Gemini, Claude. This is GEO (Generative Engine
  Optimization), the AI-era companion to SEO. Use this WHENEVER the user asks
  "how do I show up in ChatGPT / Perplexity / AI search", "AI isn't recommending
  us", "what is llms.txt", "GEO", "generative engine optimization", "make my
  content readable by AI", "get cited by LLMs", or wants their brand to be the
  answer an AI gives. Complements classic SEO (seo-audit/meta/sitemap) — do those
  first; a page an AI can't crawl or trust can't be cited.
---

# seo-geo

Become the answer, not just a blue link. AI search quotes sources it can crawl,
parse, corroborate, and trust — engineer for all four.

## When to use

The goal is visibility inside AI assistants / AI search results, not (only)
classic ranking. If the site has basic crawl/index problems, fix those first
with `seo-audit` → `seo-meta` → `seo-sitemap`; an AI can't cite a page it can't
read.

## How AI search actually picks sources

1. **Crawlable server HTML.** Most AI crawlers run little or no JavaScript. If
   your content (prices, product links, answers) only appears after client-side
   render, AI engines see an empty page. SSR the facts.
2. **Clear, extractable statements.** AI lifts self-contained sentences. "Pont
   sells original branded sneakers in Tashkent with 4–10 day delivery" is
   quotable; a marketing collage is not. Put the key facts in plain prose and
   Q&A.
3. **Corroboration across the web.** AI trusts what multiple independent sources
   agree on. A brand mentioned only on its own site is weakly grounded. Off-site
   presence (maps, directories, press, marketplaces, social) is often the
   biggest GEO lever — bigger than anything on the page.
4. **Trust / specificity.** Concrete, consistent facts (name, what you sell,
   location, policies, contacts) that match everywhere. Contradictions sink you.

## The four levers (in priority order)

### 1. Be crawlable and parseable
- SSR the facts (see point 1). Verify with `seo-audit` that the HTML a bot gets
  actually contains your content and links.
- Add `/llms.txt` — a plain-text map of what you are and your key pages. Use
  `references/llms-txt-template.md`. Keep it TRUE (see the truthfulness rule).
- Keep `Organization`/`WebSite`/`FAQPage` JSON-LD accurate (that's `seo-meta`) —
  it gives AI clean entity facts.

### 2. Write quotable, structured content
- Lead each page with a one-sentence plain-language summary of what it is.
- Use real FAQ Q&A for the questions buyers actually ask (delivery, returns,
  authenticity, payment). AI lifts these directly.
- Prefer short declarative sentences and labeled facts over adjectives.

### 3. Build off-site corroboration (usually the #1 real-world lever)
- Maps & directories for a local business (Google Business Profile, Yandex
  Maps/Business, 2GIS, Apple Maps, local catalogs).
- Consistent NAP (name, address if any, phone) everywhere.
- Marketplaces, press, partner mentions, and active social profiles linked via
  `sameAs`.
- This is where a new brand with a perfect site still loses — if WebSearch for
  the brand returns something unrelated, AI has nothing to ground on.

### 4. Earn trust with consistency
- Every channel states the same facts. One contradicted claim poisons the rest.

## THE TRUTHFULNESS RULE (non-negotiable)
Never put a claim in `llms.txt`, JSON-LD, FAQ, or body copy that the business
does not actually deliver — a showroom it doesn't have, pickup it doesn't offer,
a payment method it doesn't take, a return window it won't honor, "in stock
today" when it ships cross-border. **AI redistributes these claims at scale and
verbatim.** A false GEO claim becomes an AI telling a customer something untrue,
which is worse than being invisible. When the owner hasn't confirmed a claim,
leave it out and flag it for them — do not ship aspirational copy.

## Workflow
1. `seo-audit` the key pages as a bot — confirm the facts are in the server HTML.
2. WebSearch the brand name — see what AI would actually find (and whether the
   name collides with something else). Report the off-site gap honestly.
3. Add/repair `/llms.txt` from the template; add quotable summaries + real FAQ.
4. List the off-site corroboration actions (maps/directories/social) — these are
   usually owner tasks, not code; name them explicitly.
5. Re-check: WebSearch again later; AI citation lags crawl by weeks.

## Bundled resources
- `references/llms-txt-template.md` — a truthful `/llms.txt` template + what AI
  crawlers to allow in robots.txt, and the GEO measurement approach.
