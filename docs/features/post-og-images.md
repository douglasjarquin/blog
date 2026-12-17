# Post OG images

Post OG images generates a 1200x630 PNG social preview card at `/og-image/<slug>.png` for every published post without a custom `ogImage`, wires it into post `og:image`, `twitter:image`, and `BlogPosting` JSON-LD `image` metadata, and keeps `/social-card.png` on non-post pages.

## Sub-features

- `og-post-image` (manual) serves a `1200 x 630` `image/png` at `/og-image/<slug>.png` for a published post without custom `ogImage` frontmatter.
- `og-post-meta` (manual) points `og:image`, `twitter:image`, and `BlogPosting` JSON-LD `image` on `/posts/<slug>/` to `https://www.douglasjarquin.com/og-image/<slug>.png`.
- `og-fallback` (manual) keeps `https://www.douglasjarquin.com/social-card.png` on non-post pages (`/`, `/about/`, `/posts/`, `/notes/`, `/notes/<slug>/`).
- `og-draft` (automated) keeps draft post `/og-image/<draft-slug>.png` files out of production builds. Covered by `pnpm test:drafts`.
- `og-missing` (manual) shows the site 404 page for `/og-image/`, `/og-image/<slug>.png/`, and unknown slugs.

## How to get to it (user POV)

- Open `/og-image/<slug>.png` directly, for example `/og-image/2026/11/12/positive-constraints.png`.
- Open a published post such as `/posts/2026/11/12/positive-constraints/` and follow its `og:image`, `twitter:image`, or `BlogPosting` JSON-LD `image` URL.
- Open `/social-card.png` directly, or follow `og:image` or `twitter:image` from `/`, `/about/`, `/posts/`, or `/notes/2025-01-31-bitcoin/`.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321` in this checkout.
- Published post `Positive constraints` exists at `/posts/2026/11/12/positive-constraints/` and has no custom `ogImage` frontmatter.
- Do not use `mise run dev` for `og-draft` or `og-missing` production proof.

- **Direct post OG image.** Open `/og-image/2026/11/12/positive-constraints.png`.
  Status is `200` and `Content-Type` is `image/png`.
  The image is `1200 x 630` pixels and shows the green `DJ` badge, `THURSDAY, NOVEMBER 12, 2026`, `Positive constraints`, and `by Douglas Jarquin`.
- **Post head and JSON-LD.** Open `/posts/2026/11/12/positive-constraints/`.
  `<meta content="https://www.douglasjarquin.com/og-image/2026/11/12/positive-constraints.png" property="og:image">` and `property="twitter:image"` are present in `<head>`, with `og:image:width` `1200` and `og:image:height` `630`.
  The inline `application/ld+json` `BlogPosting` object has `"image":"https://www.douglasjarquin.com/og-image/2026/11/12/positive-constraints.png"`.
- **Non-post fallback.** Open `/`, `/about/`, `/posts/`, and `/notes/2025-01-31-bitcoin/`.
  Each page sets `og:image` and `twitter:image` to `https://www.douglasjarquin.com/social-card.png`.
  Opening `/social-card.png` returns status `200` and `image/png` (`1200 x 630` pixels).
- **Draft omitted.** Open `/og-image/examples/draft-post.png`.
  Status is `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
- **Missing and trailing-slash URLs.** Open `/og-image/does-not-exist.png`, `/og-image/`, and `/og-image/2026/11/12/positive-constraints.png/`.
  Each returns status `404` with the same 404 title and heading as the draft URL.
- **Proof.** Capture the rendered OG image at `/og-image/2026/11/12/positive-constraints.png`.
  Keep a screenshot showing the `DJ` badge, `THURSDAY, NOVEMBER 12, 2026`, `Positive constraints`, and `by Douglas Jarquin`, along with HTTP `200` (`image/png`).

## Gotchas

- `og:image`, `twitter:image`, and `BlogPosting` JSON-LD `image` emit absolute `https://www.douglasjarquin.com/...` URLs even when previewing on `http://localhost:4321`.
  To inspect local branch changes to a generated PNG, open `http://localhost:4321/og-image/<slug>.png` directly.
- PNG routes do not use a trailing slash.
  Live `/og-image/2026/11/12/positive-constraints.png/` returns status `404`.
  TODO(verify): whether local `mise run preview` returns `404` or `200` for `/og-image/2026/11/12/positive-constraints.png/`.
- Only posts without custom `ogImage` frontmatter generate `/og-image/<slug>.png`.
  No currently published post sets custom `ogImage` frontmatter, so all 7 published posts generate `/og-image/<slug>.png`.
  TODO(verify): a published post with custom `ogImage` frontmatter uses that URL instead of `/og-image/<slug>.png`.
- `/og-image/<slug>.png` URLs are omitted from `sitemap-0.xml`, `/llms.txt`, and `/.well-known/ai-catalog.json`.
- These are PNG files, not HTML pages.
  The `Douglas Jarquin` site header is not present on `/og-image/<slug>.png` or `/social-card.png`.
- `mise run test` does not cover these PNG routes or HTML meta tags.
  It checks AI Catalog fixture slugs.
  `og-draft` is `automated` because `pnpm test:drafts` checks that draft posts do not emit `dist/og-image/<draft-slug>.png`.
