# Share a post preview

Share a post preview is the image used when a published post URL is shared: the post page's `og:image` and `twitter:image` point at `/og-image/<slug>.png`, that PNG returns status `200` with `Content-Type` `image/png`, and the BlogPosting JSON-LD `image` uses the same URL.

## Sub-features

- `share-post-meta` (manual) points a published post's `og:image` and `twitter:image` at `/og-image/<slug>.png`, with `twitter:card` `summary_large_image`.
- `share-post-png` (manual) serves that PNG at `/og-image/<slug>.png` with status `200` and `Content-Type` `image/png`.
- `share-post-jsonld` (manual) sets BlogPosting JSON-LD `image` to the same PNG URL.
- `share-default` (manual) uses `/social-card.png` for `og:image` and `twitter:image` on Home, Notes, About, and other non-post HTML pages.
- `share-missing` (manual) shows the site 404 page for an unknown `/og-image/<slug>.png`.
- `share-draft` (automated) keeps draft posts from getting a production `/og-image/<slug>.png`. Covered by `pnpm test:drafts`.

## How to get to it (user POV)

- Open a published post, for example `/posts/2026/11/12/positive-constraints/`, and read the document head. There is no Share control on the page.
- Open `/og-image/<slug>.png` directly, for example `/og-image/2026/11/12/positive-constraints.png`.
- Open `/`, `/notes/`, `/notes/2025-01-31-bitcoin/`, or `/about/` and read the document head for the default card.
- Open `/social-card.png` directly.
- Open an unknown PNG path, for example `/og-image/does-not-exist.png`.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321/` in this checkout.
- Published post `Positive constraints` exists at `/posts/2026/11/12/positive-constraints/`.
- Do not use `mise run dev` for `share-draft` production proof.

- **Post meta.** Open `/posts/2026/11/12/positive-constraints/`.
  Status is `200`.
  The document head includes `<meta content="https://www.douglasjarquin.com/og-image/2026/11/12/positive-constraints.png" property="og:image">`, `<meta content="https://www.douglasjarquin.com/og-image/2026/11/12/positive-constraints.png" property="twitter:image">`, and `<meta content="summary_large_image" property="twitter:card">`.
  It also includes `<meta content="1200" property="og:image:width">` and `<meta content="630" property="og:image:height">`.
  `og:type` is `article`.
  There is no Share control.
- **Post OG PNG.** Open `/og-image/2026/11/12/positive-constraints.png`.
  Status is `200`.
  `Content-Type` is `image/png`.
  Live `Content-Length` is `30482`.
  The file is a 1200×630 PNG.
  It shows `DJ`, `THURSDAY, NOVEMBER 12, 2026`, `Positive constraints`, and `by Douglas Jarquin`.
  The same values hold for `curl -sS -I https://www.douglasjarquin.com/og-image/2026/11/12/positive-constraints.png` (`HTTP/2 200`, `content-type: image/png`, `content-length: 30482`).
  Local `mise run preview` returns `HTTP/1.1 200 OK` and `Content-Type: image/png` for the same path.
- **JSON-LD image.** On the same post page, the `application/ld+json` script is a `BlogPosting` whose `image` is `https://www.douglasjarquin.com/og-image/2026/11/12/positive-constraints.png`.
- **Other published posts.** Each of the 7 published posts points `og:image`, `twitter:image`, and BlogPosting `image` at its own `/og-image/<slug>.png`, and that PNG returns status `200` with `Content-Type` `image/png`.
  The live paths are `/og-image/2026/12/08/holding-straws.png`, `/og-image/2026/12/08/rebuilding-a-personal-site-without-rewriting-the-archive.png`, `/og-image/2026/11/12/positive-constraints.png`, `/og-image/2026/10/15/the-butt-eval.png`, `/og-image/2026/09/22/two-is-one-one-is-none.png`, `/og-image/2025/01/01/default-apps.png`, and `/og-image/2024/12/04/hello-world-again.png`.
- **Home default.** Open `/`.
  Status is `200`.
  The document head includes `<meta content="https://www.douglasjarquin.com/social-card.png" property="og:image">`, `<meta content="https://www.douglasjarquin.com/social-card.png" property="twitter:image">`, and `<meta content="summary_large_image" property="twitter:card">`.
  `og:type` is `website`.
  Home JSON-LD is a `WebSite` plus `Person` graph, not `BlogPosting`.
  The Person `image` is `https://www.douglasjarquin.com/profile.jpg`, not `/social-card.png` and not `/og-image/<slug>.png`.
- **Notes default.** Open `/notes/` and `/notes/2025-01-31-bitcoin/`.
  Each page's `og:image` and `twitter:image` are `https://www.douglasjarquin.com/social-card.png`.
  `twitter:card` is `summary_large_image`.
  `og:type` is `website`.
  Neither page has an `application/ld+json` script.
- **About default.** Open `/about/`.
  `og:image` and `twitter:image` are `https://www.douglasjarquin.com/social-card.png`.
  `twitter:card` is `summary_large_image`.
  `og:type` is `website`.
  There is no `application/ld+json` script.
- **Default PNG.** Open `/social-card.png`.
  Status is `200`.
  `Content-Type` is `image/png`.
  Live `Content-Length` is `630386`.
  The file is a 1200×630 PNG.
  It shows `DJ`, `Doug Blog`, and `by Douglas Jarquin`.
  The same status and type hold for `curl -sS -I https://www.douglasjarquin.com/social-card.png`.
- **Missing slug.** Open `/og-image/does-not-exist.png`.
  Status is `404`.
  `Content-Type` is `text/html; charset=utf-8`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
  That 404 page's `og:image` and `twitter:image` are `https://www.douglasjarquin.com/social-card.png`.
  The same 404 title and heading hold for `/og-image/2026/11/12/does-not-exist.png`, `/og-image/examples/draft-post.png`, `/og-image/examples/social-image.png`, `/og-image/`, and `/og-image/2026/11/12/positive-constraints` (no `.png`).
  `curl -sS -I https://www.douglasjarquin.com/og-image/does-not-exist.png` returns `HTTP/2 404` and `content-type: text/html; charset=utf-8`.
- **Proof.** Capture the post document head showing `og:image` and `twitter:image` for `/og-image/2026/11/12/positive-constraints.png`.
  Keep a screenshot of that PNG that shows `DJ`, `Positive constraints`, and `by Douglas Jarquin`.

## Gotchas

- There is no Share control on HTML pages.
  Inspect the document head or open the PNG URL.
- The PNG path uses the post slug, including date folders.
  `Positive constraints` is `/og-image/2026/11/12/positive-constraints.png`, not `/og-image/positive-constraints.png`.
- HTML post URLs observed on the live site use a trailing slash.
  OG image files do not.
  Live `/og-image/2026/11/12/positive-constraints.png/` returns status `404` with the site 404 page.
  Local `mise run preview` serves that trailing-slash URL as status `200` with `Content-Type` `image/png` and the same PNG body; do not treat that as the live behavior.
  Live missing PNG responses use `Content-Type: text/html; charset=utf-8`.
  Local `mise run preview` uses `Content-Type: text/html` for those 404 pages.
  Live `/og-image/2026/11/12/positive-constraints` (no `.png`) returns the same 404.
  Live `/og-image` (no trailing slash) redirects to `/og-image/` and then returns the same 404.
  Local `mise run preview` returns status `404` for `/og-image` with no redirect.
- Every live published post uses `/og-image/<slug>.png`.
  None of the 7 published posts uses `/social-card.png` as `og:image`.
  TODO(verify): a published post with custom `ogImage` frontmatter uses that URL instead of `/og-image/<slug>.png`.
- `/og-image/<slug>.png` URLs are omitted from `sitemap-0.xml`, `/llms.txt`, and `/.well-known/ai-catalog.json`.
- `/og-image/<slug>.png` and `/social-card.png` are PNG files, not HTML pages.
  The `Douglas Jarquin` site header is not present.
- Home, About, `/notes/`, a note page, `/posts/`, `/tags/`, `/tags/life/`, `/now/`, `/uses/`, and the site 404 page all use `/social-card.png` for `og:image` and `twitter:image`.
- `twitter:card` is `summary_large_image` on post pages and on those non-post pages.
- Only post pages have BlogPosting JSON-LD.
  About, Notes, a note page, and the posts index have no `application/ld+json` script.
  Home JSON-LD Person `image` is `/profile.jpg`; do not treat that as the share preview.
- The Markdown mirror `/posts/2026/11/12/positive-constraints.md` has no `og:image` or JSON-LD.
  Status is `200` with `Content-Type` `text/markdown; charset=utf-8`.
- The per-post PNG and `/social-card.png` are different files (live `30482` vs `630386` bytes).
  Do not treat a `/social-card.png` preview as proof of `share-post-png`.
- The live PNG date line `THURSDAY, NOVEMBER 12, 2026` holds for live and other UTC builds.
  A local UTC `mise run build` matches that date line.
  TODO(verify): the date line on a local `mise run build` in America/New_York.
- `mise run test` does not cover these HTML pages or PNG files.
  It checks AI Catalog fixture slugs.
  `share-draft` is `automated` because `pnpm test:drafts` covers it.
- `mise run verify` runs `pnpm test:og`, which checks for the expected image path in the built post’s `og:image` tag and JSON-LD script and checks that the generated PNG exists for posts without a custom image.
  Check the BlogPosting `image` field, Twitter tags, HTTP status, and content type manually.
