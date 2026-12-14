# Subscribe to RSS

Subscribe to RSS lets a visitor read the posts feed at `/rss.xml` and the notes feed at `/notes/rss.xml`, discover those feeds from any page head, `/llms.txt`, and the AI Catalog, and receive only published posts.

## Sub-features

- `rss-posts` (manual) serves the posts feed at `/rss.xml`.
- `rss-notes` (manual) serves the notes feed at `/notes/rss.xml`.
- `rss-discover` (manual) advertises both feeds from HTML pages, `/llms.txt`, and the AI Catalog.
- `rss-items` (manual) lists published posts and notes with titles, links, and dates.
- `rss-dates` (automated) checks that every `pubDate` has a clock, and that each note's `pubDate` is the frontmatter instant in GMT. `pnpm test:rss`.
- `rss-draft` (automated) keeps draft posts off `/rss.xml`. Covered by `pnpm test:drafts`.

## How to get to it (user POV)

- Open `/rss.xml` directly.
- Open `/notes/rss.xml` directly.
- From any HTML page, read the document head `Blog` and `Notes` alternate links.
- Open `/llms.txt` and choose `Posts RSS feed` or `Notes RSS feed`.
- Open `/.well-known/ai-catalog.json` and follow the `Posts feed` or `Notes feed` URL.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321/` in this checkout.
- Published post `Positive constraints` exists at `/posts/2026/11/12/positive-constraints/`.
- Published note `Bitcoin price prediction` exists at `/notes/2025-01-31-bitcoin/`.
- Do not use `mise run dev` for `rss-draft` production proof.

- **Posts feed.** Open `/rss.xml`.
  Status is `200`.
  The document is RSS 2.0.
  The channel title is `Douglas Jarquin`.
  The channel description is `I'm Doug and this is my site. I write about web development, programming, and other things I'm interested in.`
  The channel link is `https://www.douglasjarquin.com/`.
- **Posts items.** The posts feed has 7 items, in this order: `Hello world! (again)`, `My default apps of 2024`, `Two is one. One is none.`, `The butt eval`, `Positive constraints`, `Holding Straws`, `Rebuilding a personal site without rewriting the archive`.
  The `Positive constraints` item link is `https://www.douglasjarquin.com/posts/2026/11/12/positive-constraints/`.
  Its description is `Limits force decisions. Manufacture them on purpose: word limits, smaller budgets, hard deadlines.`
  Its `pubDate` is `Thu, 12 Nov 2026 00:00:00 GMT` for live and other UTC builds only.
  A local `mise run build` in America/New_York emits `Thu, 12 Nov 2026 05:00:00 GMT`; do not treat that as a failure.
  The feed does not contain `Bitcoin price prediction`.
- **Notes feed.** Open `/notes/rss.xml`.
  Status is `200`.
  The document is RSS 2.0.
  The channel title is `Douglas Jarquin`.
  The channel description matches the posts feed.
  The channel link is `https://www.douglasjarquin.com/`.
- **Notes items.** The notes feed has 1 item, `Bitcoin price prediction`.
  The item link is `https://www.douglasjarquin.com/notes/2025-01-31-bitcoin/`.
  Its `pubDate` is `Fri, 31 Jan 2025 04:11:00 GMT`.
  The item has no description.
  The feed does not contain `Positive constraints`.
- **Page head.** Open `/`.
  The document head includes `<link href="/rss.xml" title="Blog" rel="alternate" type="application/rss+xml">` and `<link href="/notes/rss.xml" title="Notes" rel="alternate" type="application/rss+xml">`.
- **llms.txt entry.** Open `/llms.txt`.
  Under `## Optional`, `Posts RSS feed` links to `https://www.douglasjarquin.com/rss.xml` and `Notes RSS feed` links to `https://www.douglasjarquin.com/notes/rss.xml`.
- **Catalog entry.** Open `/.well-known/ai-catalog.json`.
  `Posts feed` has type `application/rss+xml` and URL `https://www.douglasjarquin.com/rss.xml`.
  `Notes feed` has type `application/rss+xml` and URL `https://www.douglasjarquin.com/notes/rss.xml`.
- **Draft omitted.** Open `/rss.xml`.
  The document does not contain `A working draft title` or `/posts/examples/draft-post/`.
- **Unknown feed URL.** Open `/feed.xml`.
  Status is `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
  `/atom.xml` and `/rss/` return the same 404 title and heading.
- **Proof.** Capture the posts feed.
  Keep a screenshot that shows channel title `Douglas Jarquin` and the `Positive constraints` item.

## Gotchas

- The live `Main menu` is `Home`, `About`, `Blog`, and `Notes`.
  There is no RSS control and no Search control on those pages.
  Subscribe by opening a feed URL, a head alternate link, `/llms.txt`, or the AI Catalog.
- `/rss.xml` is the posts feed.
  `/notes/rss.xml` is the notes feed.
  Both channels use the title `Douglas Jarquin` and the same description.
- The posts feed lists every published post (7 items).
  The home Posts table lists only 5 recent posts.
- Item order is oldest first.
  `Hello world! (again)` is first.
  `Rebuilding a personal site without rewriting the archive` is last.
- Note items have no description.
  Post items include a description.
- These are XML documents, not HTML pages.
  The `Douglas Jarquin` site header is not present.
- Live `/rss.xml` and `/notes/rss.xml` respond with `Content-Type: application/xml`.
  Local `mise run preview` responds with `Content-Type: text/xml`.
  The `/rss.xml` body matches live only for UTC builds; post `pubDate` hours shift 5 hours in EST and 4 in EDT.
  The `/notes/rss.xml` body matches live regardless of build timezone.
- HTML pages observed on the live site use a trailing slash.
  Feed files do not.
  Live `/rss.xml/` and `/notes/rss.xml/` return status `404`.
  Local `mise run preview` serves those trailing-slash URLs as status `200` with the same XML body; do not treat that as the live behavior.
- `/feed.xml`, `/atom.xml`, and `/rss/` return status `404` with the site 404 page.
- The sitemap does not list `/rss.xml` or `/notes/rss.xml`.
- Choosing a feed item link opens that post or note.
  That is the Read a post or Read a note feature, not the rows above.
- `mise run test` does not cover these XML documents.
  It checks AI Catalog fixture slugs.
  `rss-draft` is `automated` because `pnpm test:drafts` covers it.
