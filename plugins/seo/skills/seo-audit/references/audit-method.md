# Audit method — how to fetch and extract the signals

The whole skill rests on reading the bytes a crawler actually receives. Do the
fetching with your own tools and extract the signals inline. Only the target
page is read; nothing else is fetched.

## User-Agents to send
Fetch each URL twice and compare the two responses:
- **Browser:** a normal desktop Chrome User-Agent string.
- **Googlebot:** the standard Googlebot User-Agent string.
- (optional) Bingbot or YandexBot — they often place metadata in the head when
  Googlebot does not, which is itself the diagnosis.

Send the User-Agent as a request header, do not auto-follow redirects, and read
the raw response so you can inspect each hop and the final HTML.

## What to extract, per URL
- **Status chain:** follow redirects one hop at a time so you see each hop's
  status and its `Location`. Flag a 302 where a 301 is meant, chains, and loops.
- **`x-robots-tag`** response header (a noindex can hide here, not only in the
  meta tag).
- Split the HTML at the end of the head section. For the title element, the
  canonical link, and the robots meta, record whether each sits in the head or in
  the body. **Body placement for Googlebot is the headline finding.**
- Heading count (want exactly one top-level heading), the html lang attribute,
  and the viewport meta.
- The social title and social image meta tags.
- Every structured-data script block: parse it and list each type; flag any block
  that fails to parse (invalid JSON kills the rich result).

## Quick manual checks
- Status and headers only: request the page with the Googlebot User-Agent and a
  headers-only (HEAD) request, then read the status line, any redirect location,
  and the robots response header.
- Head vs body: fetch the page and look at whether the canonical link appears
  before the end of the head or after the body opens.

## The tell
If canonical and title appear in the head for a browser but in the body for
Googlebot, that is the streaming-metadata indexing bug — fix it in `seo-meta`.
