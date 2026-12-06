# Read a post

Read a post lets a visitor open a published article at `/posts/<slug>/`, see its title, metadata, and body, follow its tags to other posts, and read the same article as Markdown.

## Sub-features

- `post-open` (manual) opens a published post from each supported entry point.
- `post-render` (manual) shows the title, description, date, location, reading time, and body.
- `post-tags` (manual) lists tag links when the post has tags.
- `post-back` (manual) returns to the posts index.
- `post-markdown` (manual) serves a Markdown mirror of the same post.
- `post-draft` (automated) keeps draft posts off production listings and URLs. Covered by `pnpm test:drafts`.
- `post-missing` (manual) shows the site 404 page for an unknown slug.

## How to get to it (user POV)

- Open `/posts/<slug>/` directly, for example `/posts/2026/11/12/positive-constraints/`.
- From `/`, choose a title in the Posts table.
- Choose `Blog` in the `Main menu` or footer, then choose a post title on `/posts/`.
- Choose a `#tag` on a post or on `/posts/`, then choose a post title on `/tags/<tag>/`.
- Open `/rss.xml` and follow a post item link.
- Open the same path with a `.md` extension, for example `/posts/2026/11/12/positive-constraints.md`.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- TODO(verify): the listen URL printed by `mise run preview` before using the local path.
- Published post `Positive constraints` exists at `/posts/2026/11/12/positive-constraints/`.
- Do not use `mise run dev` for `post-draft` or `post-missing` production proof.

- **Direct URL.** Open `/posts/2026/11/12/positive-constraints/`.
  The document title is `Positive constraints • Douglas Jarquin`.
  The article heading is `Positive constraints`.
- **Home entry.** Open `/`.
  Choose the `Positive constraints` link in the Posts table (the live table caption is `Recent rounds`).
  The same post page loads.
- **Posts index.** Choose `Blog` in the `Main menu` (`aria-label="Main menu"`).
  The posts page heading is `Posts`.
  Choose `Positive constraints`.
  The post page loads again.
- **Footer entry.** Choose `Blog` in `Footer links`.
  The posts index at `/posts/` loads.
- **Tag entry.** On the post, choose `#life` under `Post tags`.
  The tag page heading is `Posts about life`.
  Choose `Positive constraints` to return to the post.
- **RSS entry.** Open `/rss.xml`.
  Follow the item whose title is `Positive constraints`.
  The post page loads.
- **Rendered article.** On the post page, the meta line is `11/12/2026 · Davie, FL · 3 min read`.
  The lead paragraph is `Limits force decisions. Manufacture them on purpose: word limits, smaller budgets, hard deadlines.`
  The body includes `Everyone thinks constraints are the enemy.`
- **Tags.** The `Post tags` list contains a link `#life` to `/tags/life/`.
- **Back to index.** Choose `← All posts`.
  The posts index at `/posts/` loads with heading `Posts`.
- **Markdown mirror.** Open `/posts/2026/11/12/positive-constraints.md`.
  The document starts with `# Positive constraints`, a blockquote of the description, a `Published:` line for `2026-11-12`, and `Source: https://www.douglasjarquin.com/posts/2026/11/12/positive-constraints/`.
  The exact value `Published: 2026-11-12T00:00:00.000Z` holds for live and other UTC builds only.
  A local `mise run build` in America/New_York emits `Published: 2026-11-12T05:00:00.000Z`; do not treat that offset as a failure.
- **Draft omitted.** Open `/posts/examples/draft-post/`.
  Status is `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
  `/` and `/posts/` do not contain `A working draft title`.
- **Missing slug.** Open `/posts/does-not-exist/`.
  Status is `404` with the same 404 title and heading as the draft URL.
- **Proof.** Capture the populated article.
  Keep a screenshot that shows the `Douglas Jarquin` header, heading `Positive constraints`, the meta line, and the lead paragraph.

## Gotchas

- `mise run dev` includes draft posts; `mise run build`, `mise run preview`, and the live site omit them.
  TODO(verify): `mise run dev` at `http://localhost:4321/posts/examples/draft-post/` shows heading `A working draft title`.
- Header `Blog` goes to `/posts/`, not to a post.
  `aria-current="page"` is set on `Blog` for any path under `/posts/`, including a post page.
- The live `Main menu` is `Home`, `About`, `Blog`, and `Notes`.
  There is no Search control on those pages, so search is not an entry point for this feature.
- A Webmentions heading is not present on `Positive constraints`.
  TODO(verify): whether any published post shows webmentions.
- The live `/posts/` listing has 5 published posts and no `Next page →` control.
- HTML post URLs observed on the live site use a trailing slash.
  Markdown mirrors replace that slash with `.md`.
- Markdown `Published:` is an ISO timestamp whose UTC offset follows the build timezone.
  Live (UTC) is `2026-11-12T00:00:00.000Z`.
  Local America/New_York is `2026-11-12T05:00:00.000Z`.
- `mise run test` does not cover these HTML pages.
  It checks AI Catalog fixture slugs, so none of the rows above are `automated`.
