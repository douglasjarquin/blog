# douglasjarquin.com verification map

This directory is the maintained source for verifying the user-facing behavior of douglasjarquin.com.
Read the index before driving the site, then use the matching feature file as the recipe.

## Baseline preconditions

- Use mise.
- Run `mise install` to install the pinned Node and pnpm versions, then run `mise run deps`.
- For production-like behavior (drafts omitted, matching the live site), run `mise run build` then `mise run preview`.
- For draft-visible local pages, run `mise run dev` and open `http://localhost:4321`.
- TODO(verify): the listen URL printed by `mise run preview`.
  README.md and AGENTS.md document `localhost:4321` only for `mise run dev`.
- The published fixture post is `Positive constraints` at `/posts/2026/11/12/positive-constraints/`.
- `https://www.douglasjarquin.com` is an allowed read-only target when verifying currently published `main`.
- For unpublished branch work, drive the local preview from this checkout, not the live site.
- Never drive a local instance that was not started by this verification run.

## Driving conventions

- Start every recipe from the baseline state unless its preconditions say otherwise.
- Prefer ARIA roles and accessible names over CSS selectors or DOM position.
  Stable names on this site include the `Main menu` navigation, the `Blog` link, `Post tags`, and `skip to content`.
- Treat every command as literal.
  Keep quoted names and flags unchanged.
  Use only commands from `README.md` and `AGENTS.md`: `mise install`, `mise run deps`, `mise run dev`, `mise run build`, `mise run preview`, `mise run check`, `mise run lint`, `mise run format`, `mise run test`, and `mise run verify`.
- Run browser actions in a real browser against the local preview or the live site.
  This repo has no `control-*` harness and no Playwright specs.
- The visitor-facing site is static and read-only.
  Do not invent mutations or seed commands.
- Do not treat a `mise run dev` page as proof of production draft handling.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- UI proof includes the document title, the visible heading, and a screenshot with the site identity visible (`Douglas Jarquin` in the header).
- HTTP proof includes the URL and status code (`200` vs `404`).
- Markdown proof includes the `#` title, the `Source:` URL, and body text.
- Record the feature ID and entry point used with every artifact.
- Report an unreachable path with the attempted URL or control and the unmet precondition.
- Do not report a skipped entry point as verified through a different path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior.
It then uses exactly four H2 sections in this order.

1. `Sub-features` lists short IDs with one line for each behavior.
  Mark a row `automated` only when an existing test in this repo covers it; otherwise mark it `manual`.
2. `How to get to it (user POV)` lists every user entry point.
3. `Driving it with <harness>` starts with `Preconditions:` and uses labeled bullets that pair each user action with an exact command and observable result.
4. `Gotchas` lists traps that can waste or invalidate a verification run.

Keep implementation details out of the map.
Name only user paths, stable handles, required state, commands, and observable proof.

## Features

- [Read a post](./read-post.md) covers opening a published post from the home table, posts index, tags, RSS, and direct URL, plus Markdown, drafts, and missing slugs.
- [Read a note](./read-note.md) covers opening a published note from the home list, notes index, notes RSS, and direct URL, plus Markdown and missing slugs.
- [Read About](./read-about.md) covers opening the About page from the home lead, main menu, footer, and direct URL, plus Now, Uses, and the `/tools/` redirect.
- [Browse posts by tag](./browse-posts-by-tag.md) covers the tags index, a tag page, and reaching those pages from the tags index, a post, the posts index, and a direct URL.
- [Subscribe to RSS](./subscribe-rss.md) covers the posts feed at `/rss.xml`, the notes feed at `/notes/rss.xml`, discovery from the page head, `/llms.txt`, and the AI Catalog, plus drafts omitted from the posts feed.
- [Site search](./site-search.md) covers the missing Search control on HTML pages, the production index files at `/pagefind/pagefind.js` and `/pagefind/pagefind-entry.json`, and the 404 for `/search/` and `/pagefind/`.
- [Read Home](./read-home.md) covers opening `/` from the brand, site title, main menu, footer, and direct URL, plus the greeting, recent posts table, notes list, and missing `/home/` and `/index.md`.
- [Browse the posts index](./browse-posts-index.md) covers the `/posts/` and `/notes/` listing pages, reaching them from the Main menu, footer, Home, and a direct URL, plus a missing page number.
- [Share a post preview](./share-post-preview.md) covers per-post images at `/og-image/<slug>.png` on a post's `og:image`, `twitter:image`, and BlogPosting JSON-LD `image`, the default `/social-card.png` on Home, Notes, and About, and a missing slug.
- [Post OG images](./post-og-images.md) covers generated per-post PNG cards at `/og-image/<slug>.png`, post `og:image`, `twitter:image`, and `BlogPosting` JSON-LD `image` wiring, non-post `/social-card.png` fallback, and draft or missing URLs.
