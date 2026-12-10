# llms.txt + AI-crawler reference

Throughout, `{{SITE}}` stands for your own site origin — replace it with your
real one. Paths are written relative so they carry no domain.

## What llms.txt is
A plain-text or Markdown file served at the path `/llms.txt` that tells AI models
what your site is and where the important content lives. It is a proposed
convention (search "llms.txt" for the spec), not yet universally consumed — but
it is cheap, it documents your entity cleanly, and adoption is growing. Serve it
at the root as plain text or markdown, returning a 200, not a 404.

## Template (fill with TRUE facts only)
```markdown
# Your Brand

> One sentence: what you are, what you sell, who for, where. Make it quotable.

Your Brand sells [what] to [who] in [where]. [One differentiator that is actually
true.]

## Key facts
- What we sell: [categories]
- Delivery: [real timeframe, e.g. 4–10 days]
- Returns: [real policy — e.g. within 2 days if defective or wrong size]
- Payment: [only methods you truly accept]
- Contact: [real channel]

## Important pages
- Home: {{SITE}}/
- Catalog: {{SITE}}/catalog
- Help / FAQ: {{SITE}}/help
- Delivery & returns: {{SITE}}/warranty

## What we do NOT offer
- [Be explicit about what you don't do, so AI doesn't invent it — e.g. "no
  physical showroom", "no same-day pickup". Only list the ones that could be
  wrongly assumed.]
```

Every line must survive the question "will the owner stand behind this to a
customer?" If not, cut it. (See the truthfulness rule in SKILL.md.)

## AI crawlers — robots.txt
Decide deliberately whether to allow AI crawlers. To be cited, you generally want
to ALLOW the ones that feed answers. The user-agent tokens to know, by vendor:
- OpenAI: a training crawler, a ChatGPT-search crawler, and a user-triggered
  browsing agent.
- Perplexity: a crawler and a user agent.
- Google: a token that controls Gemini / AI-Overviews training use. Blocking it
  does NOT remove you from Google Search.
- Anthropic: a crawler and a user agent.
- Apple: an extended-training token. Common Crawl: a crawler that feeds many
  models.

Most stores want citations, so they ALLOW the AI search crawlers in robots.txt and
add a `Sitemap:` line pointing to their sitemap index. Note: blocking a bot means
you won't be cited by that engine. Only block if you have a real reason (e.g. you
don't want training use — then block the training crawlers but keep the search
crawlers allowed).

## Measuring GEO
- There is no "rank" — measure by asking the assistants directly: pose the buyer
  questions ("where to buy original Nike in Tashkent") to ChatGPT, Perplexity,
  Gemini and Claude, and see if you are named or linked.
- Track referral traffic from AI sources in analytics.
- Re-check over weeks — AI citation lags crawling and corroboration. A brand-new
  site won't be cited the day after shipping llms.txt; the off-site presence has
  to accumulate first.
