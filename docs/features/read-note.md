# Read a note

Read a note lets a visitor open a published note at `/notes/<slug>/`, see its title, datetime, and body, browse the notes index, and read the same note as Markdown.

## Sub-features

- `note-open` (manual) opens a published note from each supported entry point.
- `note-render` (manual) shows the title, datetime, and body.
- `note-index` (manual) lists notes on `/notes/` under heading `Notes`.
- `note-markdown` (manual) serves a Markdown mirror of the same note.
- `note-missing` (manual) shows the site 404 page for an unknown slug.

## How to get to it (user POV)

- Open `/notes/<slug>/` directly, for example `/notes/2025-01-31-bitcoin/`.
- From `/`, choose a title in the Notes list.
- Choose `Notes` in the `Main menu` or footer, then choose a note title on `/notes/`.
- Open `/notes/rss.xml` and follow a note item link.
- Open the same path with a `.md` extension, for example `/notes/2025-01-31-bitcoin.md`.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321/` in this checkout.
- Published note `Bitcoin price prediction` exists at `/notes/2025-01-31-bitcoin/`.
- Notes have no draft URLs. Do not use post draft paths as proof of this feature.

- **Direct URL.** Open `/notes/2025-01-31-bitcoin/`.
  The document title is `Bitcoin price prediction • Douglas Jarquin`.
  The article heading is `Bitcoin price prediction`.
- **Home entry.** Open `/`.
  Choose the `Bitcoin price prediction` link in the Notes list (the section heading `Notes` links to `/notes/`).
  The same note page loads.
- **Notes index.** Choose `Notes` in the `Main menu` (`aria-label="Main menu"`).
  The notes page heading is `Notes`.
  The intro is `Small thoughts. Usually shorter than a post.`
  Choose `Bitcoin price prediction`.
  The note page loads again.
- **Footer entry.** Choose `Notes` in `Footer links`.
  The notes index at `/notes/` loads.
- **RSS entry.** Open `/notes/rss.xml`.
  Follow the item whose title is `Bitcoin price prediction`.
  The note page loads.
- **Rendered note.** On the note page, the datetime is `01/31/2025, 04:11 AM`.
  The body is `1 million dollars by 2030.`
  That datetime holds for live and other UTC builds only.
  TODO(verify): a local `mise run build` in America/New_York shows `01/30/2025, 11:11 PM`.
- **Index listing.** On `/notes/`, the `Recent notes` list contains `Bitcoin price prediction`.
  There is no `Next page →` control.
- **Markdown mirror.** Open `/notes/2025-01-31-bitcoin.md`.
  The document starts with `# Bitcoin price prediction`, a blockquote of the description, `Published: 2025-01-31T04:11:00.000Z`, and `Source: https://www.douglasjarquin.com/notes/2025-01-31-bitcoin/`.
  The body is `1 million dollars by 2030.`
- **Missing slug.** Open `/notes/does-not-exist/`.
  Status is `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
- **Proof.** Capture the populated note.
  Keep a screenshot that shows the `Douglas Jarquin` header, heading `Bitcoin price prediction`, the datetime, and the body.

## Gotchas

- Header `Notes` goes to `/notes/`, not to a note.
  `aria-current="page"` is set on `Notes` for any path under `/notes/`, including a note page.
- The live `Main menu` is `Home`, `About`, `Blog`, and `Notes`.
  There is no Search control on those pages, so search is not an entry point for this feature.
- A note page has no `← All notes` back link.
  Return to the index with `Notes` in the `Main menu` or footer.
- The live `/notes/` listing has 1 published note and no `Next page →` control.
- There is no draft-note URL to check.
  `/rss.xml` is the posts feed and does not list this note.
- HTML note URLs observed on the live site use a trailing slash.
  Markdown mirrors replace that slash with `.md`.
- Visible datetime follows the build timezone.
  Live (UTC) is `01/31/2025, 04:11 AM`.
  TODO(verify): America/New_York HTML datetime is `01/30/2025, 11:11 PM`.
  Markdown `Published:` stays `2025-01-31T04:11:00.000Z` on live and this UTC preview.
- `mise run test` does not cover these HTML pages.
  It checks AI Catalog fixture slugs, so none of the rows above are `automated`.
