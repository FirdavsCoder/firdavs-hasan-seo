# llms.txt + AI-crawler reference

## What llms.txt is
A plain-text/Markdown file at `/llms.txt` that tells AI models what your site is
and where the important content lives. It's a proposed convention (llmstxt.org),
not yet universally consumed — but it's cheap, it documents your entity cleanly,
and adoption is growing. Serve it at the root with `Content-Type: text/plain` (or
text/markdown). Return 200, not 404.

## Template (fill with TRUE facts only)
```markdown
# Your Brand

> One sentence: what you are, what you sell, who for, where. Make it quotable.

Your Brand (example.com) sells [what] to [who] in [where]. [One differentiator
that is actually true.]

## Key facts
- What we sell: [categories]
- Delivery: [real timeframe, e.g. 4–10 days]
- Returns: [real policy — e.g. within 2 days if defective or wrong size]
- Payment: [only methods you truly accept]
- Contact: [real channel]

## Important pages
- [Home](https://example.com)
- [Catalog](https://example.com/catalog)
- [Help / FAQ](https://example.com/help)
- [Delivery & returns](https://example.com/warranty)

## What we do NOT offer
- [Be explicit about what you don't do, so AI doesn't invent it — e.g. "no
  physical showroom", "no same-day pickup". Only list the ones that could be
  wrongly assumed.]
```

Every line must survive the question "will the owner stand behind this to a
customer?" If not, cut it. (See the truthfulness rule in SKILL.md.)

## AI crawlers — robots.txt
Decide deliberately whether to allow AI crawlers. To be cited, you generally
want to ALLOW the ones that feed answers. Common user-agents:
- `GPTBot` (OpenAI training), `OAI-SearchBot` (ChatGPT search), `ChatGPT-User`
  (user-triggered browsing)
- `PerplexityBot`, `Perplexity-User`
- `Google-Extended` (controls Gemini/AI Overviews training use; blocking it does
  NOT remove you from Google Search)
- `ClaudeBot`, `Claude-User`, `anthropic-ai`
- `Applebot-Extended`, `CCBot` (Common Crawl — feeds many models)

Example (allow AI search, as most stores want citations):
```
User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: https://example.com/sitemap-index.xml
```
Note: blocking a bot means you won't be cited by that engine. Only block if you
have a real reason (e.g. you don't want training use — then block `GPTBot`/
`Google-Extended`/`CCBot` but keep the *search* bots like `OAI-SearchBot`
allowed).

## Measuring GEO
- There's no "rank" — measure by asking the assistants directly: query ChatGPT/
  Perplexity/Gemini/Claude with the buyer questions ("where to buy original
  Nike in Tashkent") and see if you're named/linked.
- Track referral traffic from AI sources (chatgpt.com, perplexity.ai) in
  analytics.
- Re-check over weeks — AI citation lags crawling and corroboration. A brand-new
  site won't be cited the day after shipping llms.txt; the off-site presence has
  to accumulate first.
