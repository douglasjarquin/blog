# Browse posts by tag

Browse posts by tag lets a visitor open `/tags/`, see every published tag with a post count, open `/tags/<tag>/` from the tags index, a post, the posts index, or a direct URL, and see the posts listed for that tag.

## Sub-features

- `tag-index` (manual) lists published tags on `/tags/` with post counts.
- `tag-open` (manual) opens a tag page from each supported entry point.
- `tag-render` (manual) shows the breadcrumb, heading, and posts for that tag.
- `tag-back` (manual) returns to the tags index from a tag page.
- `tag-draft` (automated) keeps tags that exist only on draft posts off production URLs. Covered by `pnpm test:drafts`.
- `tag-missing` (manual) shows the site 404 page for an unknown tag.

## How to get to it (user POV)

- Open `/tags/` directly.
- From `/tags/`, choose a `#tag`, for example `#life`, to open `/tags/life/`.
- Open `/tags/<tag>/` directly, for example `/tags/life/`.
- From a post, choose a `#tag` under `Post tags`.
- Choose `Blog` in the `Main menu` or footer, then choose a `#tag` in the Tags list on `/posts/`.
- From a tag page, choose `Tags` in `Breadcrumbs` to open `/tags/`.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321/` in this checkout.
- Published post `Positive constraints` exists at `/posts/2026/11/12/positive-constraints/` and is tagged `life`.
- Do not use `mise run dev` for `tag-draft` or `tag-missing` production proof.

- **Direct index.** Open `/tags/`.
  The document title is `All Tags • Douglas Jarquin`.
  The page heading is `Tags`.
- **Index listing.** On `/tags/`, the list is `#life` `- 2 Posts`, `#hello` `- 1 Post`, `#apps` `- 1 Post`, `#setup` `- 1 Post`, and `#ai` `- 1 Post`.
- **Index entry.** On `/tags/`, choose `#life`.
  The tag page at `/tags/life/` loads.
  The page heading is `Posts about life`.
- **Direct tag.** Open `/tags/life/`.
  The document title is `Posts about life • Douglas Jarquin`.
  The page heading is `Posts about life`.
- **Post entry.** Open `/posts/2026/11/12/positive-constraints/`.
  Choose `#life` under `Post tags`.
  The same tag page loads.
- **Posts index.** Choose `Blog` in the `Main menu` (`aria-label="Main menu"`).
  The posts page heading is `Posts`.
  Choose `#life` in the `Tags` list.
  The tag page at `/tags/life/` loads again.
- **Footer entry.** Choose `Blog` in `Footer links`.
  The posts index at `/posts/` loads.
  The `Tags` list contains `#life`, `#ai`, `#apps`, `#setup`, and `#hello`.
- **Rendered tag page.** On `/tags/life/`, `Breadcrumbs` (`aria-label="Breadcrumbs"`) contains a `Tags` link to `/tags/` and `#life`.
  The list contains `Positive constraints` dated `11/12/2026` and `Two is one. One is none.` dated `09/22/2026`.
  There is no paragraph between the heading and the post list.
  There is no `Next Tags →` control.
- **Back to index.** On `/tags/life/`, choose `Tags` in `Breadcrumbs`.
  The tags index at `/tags/` loads with heading `Tags`.
- **Draft-only tag omitted.** Open `/tags/test/`.
  Status is `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
  `/tags/` does not contain `#test`.
- **Missing tag.** Open `/tags/does-not-exist/`.
  Status is `404` with the same 404 title and heading as the draft-only tag URL.
- **Proof.** Capture the populated tags index.
  Keep a screenshot that shows the `Douglas Jarquin` header, heading `Tags`, and the `#life` `- 2 Posts` row.

## Gotchas

- The live `Main menu` is `Home`, `About`, `Blog`, and `Notes`.
  Tags is not a menu item.
  On `/tags/` and `/tags/<tag>/`, no `Main menu` link has `aria-current="page"`.
- Home has no tag links.
  Reach this feature from a post's `Post tags`, from the `Tags` list on `/posts/`, from `/tags/` by choosing a `#tag`, or by opening `/tags/` or `/tags/<tag>/` directly.
- The `Tags` heading on `/posts/` is not a link.
  That page lists `#life`, `#ai`, `#apps`, `#setup`, and `#hello` in that order.
  `/tags/` lists the same tags in a different order: `#life`, `#hello`, `#apps`, `#setup`, `#ai`.
- There is no Search control on these pages, so search is not an entry point for this feature.
- `mise run dev` includes tags that exist only on draft posts; `mise run build`, `mise run preview`, and the live site omit them.
  TODO(verify): `mise run dev` at `http://localhost:4321/tags/test/` shows a tag page for `test`.
- There is no Markdown mirror.
  `/tags.md` and `/tags/life.md` return status `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
- HTML tag URLs observed on the live site use a trailing slash.
- The live `/tags/life/` listing has 2 posts and no `Next Tags →` control.
- Choosing a post title on a tag page opens that post.
  That is the Read a post feature, not the rows above.
- `mise run test` does not cover these HTML pages.
  It checks AI Catalog fixture slugs.
  `tag-draft` is `automated` because `pnpm test:drafts` covers it.
