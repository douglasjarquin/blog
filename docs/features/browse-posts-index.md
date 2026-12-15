# Browse the posts index

Browse the posts index lets a visitor open `/posts/` and `/notes/`, see every published post or note on those listing pages, reach those pages from the Main menu, footer, Home, and a direct URL, and see the site 404 page for a missing page number.

## Sub-features

- `posts-index-open` (manual) opens `/posts/` from each supported entry point.
- `posts-index-render` (manual) shows the heading, intro, year groups, tags list, skip link, brand, and footer.
- `posts-index-list` (manual) lists all 7 published posts with dates and descriptions.
- `notes-index-open` (manual) opens `/notes/` from each supported entry point.
- `notes-index-render` (manual) shows the heading, intro, and Recent notes list.
- `index-page-missing` (manual) shows the site 404 page for `/posts/2/`, `/notes/2/`, and `/posts/1/`.

## How to get to it (user POV)

- Open `/posts/` directly.
- Open `/notes/` directly.
- Choose `Blog` in the `Main menu` or footer to open `/posts/`.
- Choose `Notes` in the `Main menu` or footer to open `/notes/`.
- From `/`, choose `Posts` (the section heading) to open `/posts/`.
- From `/`, choose `Notes` (the section heading) to open `/notes/`.
- From a post, choose `← All posts` to open `/posts/`.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321/` in this checkout.
- Do not use `mise run dev` as proof of production listings.

- **Direct posts.** Open `/posts/`.
  The document title is `Posts • Douglas Jarquin`.
  The page heading is `Posts`.
  `aria-current="page"` is set on `Blog`.
- **Direct notes.** Open `/notes/`.
  The document title is `Notes • Douglas Jarquin`.
  The page heading is `Notes`.
  `aria-current="page"` is set on `Notes`.
- **Main menu posts.** Choose `Blog` in the `Main menu` (`aria-label="Main menu"`).
  The posts index at `/posts/` loads.
- **Main menu notes.** Choose `Notes` in the `Main menu`.
  The notes index at `/notes/` loads.
- **Footer posts.** Choose `Blog` in `Footer links`.
  The posts index at `/posts/` loads.
- **Footer notes.** Choose `Notes` in `Footer links`.
  The notes index at `/notes/` loads.
- **Home posts heading.** Open `/`.
  Choose `Posts` (the heading is a link to `/posts/`).
  The posts index loads.
- **Home notes heading.** On `/`, choose `Notes` (the heading is a link to `/notes/`).
  The notes index loads.
- **Post back link.** Open `/posts/2026/11/12/positive-constraints/`.
  Choose `← All posts`.
  The posts index at `/posts/` loads.
- **Rendered posts.** On `/posts/`, the intro is `Things I've written down so I can find them again.`
  Year headings are `2026`, `2025`, and `2024`.
  There is no `Pinned` heading.
  The list is `Holding Straws` dated `12/08/2026` with `Every shortcut, ignored warning, and nudged boundary is a straw you set down. You just don't get a count of what's left.`, `Rebuilding a personal site without rewriting the archive` dated `12/08/2026` with `Keep the URLs, the feed, and the archive. Everything visual is fair game to rebuild.`, `Positive constraints` dated `11/12/2026` with `Limits force decisions. Manufacture them on purpose: word limits, smaller budgets, hard deadlines.`, `The butt eval` dated `10/15/2026` with `A dyno tells you the number. Your butt tells you if the car feels fast. The same goes for AI models: you still have to try them yourself.`, `Two is one. One is none.` dated `09/22/2026` with `If you depend on only one of something, you effectively have none. The rule forces fewer things, held better.`, `My default apps of 2024` dated `01/01/2025` with `A list of my default apps across various categories.`, and `Hello world! (again)` dated `12/04/2024` with `Kicking off my blog again after a long hiatus.`
  The `Tags` list is `#life`, `#blog`, `#ai`, `#apps`, `#setup`, and `#hello`.
  There is no `Next page →` control.
  There is no `← Previous page` control.
  `/posts/` does not contain `A working draft title`.
- **Rendered notes.** On `/notes/`, the intro is `Small thoughts. Usually shorter than a post.`
  The `Recent notes` list contains `Bitcoin price prediction` dated `01/31/2025, 04:11 AM` with body `1 million dollars by 2030.`
  That datetime holds for live and other UTC builds only.
  TODO(verify): a local `mise run build` in America/New_York shows `01/30/2025, 11:11 PM`.
  There is no `Next page →` control.
  There is no `← Previous page` control.
- **Skip and chrome.** On `/posts/` and `/notes/`, `skip to content` is present and targets `#main`.
  The header shows `DJ`, `Douglas Jarquin`, and `🏎️ watching F1`.
  The footer copyright is `© Douglas Jarquin 2026 · Davie, FL`.
- **Missing page number.** Open `/posts/2/`.
  Status is `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
  `/notes/2/` and `/posts/1/` return the same 404 title and heading.
- **Proof.** Capture the populated posts index.
  Keep a screenshot that shows the `Douglas Jarquin` header, heading `Posts`, the year groups, and the `Tags` list.

## Gotchas

- The live `Main menu` is `Home`, `About`, `Blog`, and `Notes`.
  `Blog` goes to `/posts/`, not `/blog/`.
  `/blog/` returns the site 404 page.
  `aria-current="page"` is set on `Blog` for `/posts/` and any path under `/posts/`, including a post page.
  It is set on `Notes` for `/notes/` and any path under `/notes/`, including a note page.
- There is no Search control on these pages, so search is not an entry point for this feature.
- There is no theme toggle in the header or footer.
- There is no `Pinned` heading on `/posts/`.
- The live `/posts/` listing has 7 published posts and no `Next page →` or `← Previous page` control.
  The live `/notes/` listing has 1 published note and no `Next page →` or `← Previous page` control.
  The first posts page is `/posts/`. `/posts/1/` returns the site 404 page.
  TODO(verify): the URL and prev/next labels of a second page when enough published posts or notes exist to create one.
- HTML listing URLs observed on the live site use a trailing slash.
  `/posts/2` (no trailing slash) also returns status `404` with the same 404 title and heading.
- There is no Markdown mirror.
  `/posts.md` and `/notes.md` return status `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
- `skip to content` is in the document and targets `#main`.
  It is not visible until focused.
- Choosing a post title on `/posts/` or a note title on `/notes/` leaves this feature.
  Those are the Read a post and Read a note features, not the rows above.
- Choosing a `#tag` on `/posts/` leaves this feature.
  That is the Browse posts by tag feature, not the rows above.
- The `Tags` heading on `/posts/` is not a link.
- Visible note datetime follows the build timezone.
  Live (UTC) is `01/31/2025, 04:11 AM`.
  TODO(verify): America/New_York HTML datetime is `01/30/2025, 11:11 PM`.
- `mise run test` does not cover these HTML pages.
  It checks AI Catalog fixture slugs, so none of the rows above are `automated`.
