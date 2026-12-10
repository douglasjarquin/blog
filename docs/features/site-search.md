# Site search

Site search is the production-build search index for published writing: HTML pages have no Search control, `/search/` returns the site 404 page, and `/pagefind/pagefind.js` plus `/pagefind/pagefind-entry.json` return status `200` after `mise run build`.

## Sub-features

- `search-open` (manual) finds no Search control on HTML pages, so a search dialog is not reachable.
- `search-index` (manual) serves the production index files under `/pagefind/` after `mise run build`.
- `search-missing` (manual) shows the site 404 page for `/search/` and `/pagefind/`.
- `search-dev` (manual) is not a working search surface on `mise run dev`.

## How to get to it (user POV)

- Open `/` or any other HTML page and look in the header for a Search control. There is none.
- Open `/pagefind/pagefind.js` directly.
- Open `/pagefind/pagefind-entry.json` directly.
- Open `/search/` directly.
- Open `/pagefind/` directly.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321/` in this checkout.
- Do not use `mise run dev` for `search-index` production proof.

- **Header.** Open `/`.
  The document title is `Home • Douglas Jarquin`.
  `Main menu` (`aria-label="Main menu"`) is `Home`, `About`, `Blog`, and `Notes`.
  There is no Search control.
- **Other HTML pages.** Open `/about/`, `/posts/`, `/notes/`, and `/posts/2026/11/12/positive-constraints/`.
  Each page's `Main menu` is the same four links.
  None of those pages has a Search control.
- **Index script.** Open `/pagefind/pagefind.js`.
  Status is `200`.
- **Index manifest.** Open `/pagefind/pagefind-entry.json`.
  Status is `200`.
  The document has `version` `1.5.2` and `page_count` `10`.
- **Missing search page.** Open `/search/`.
  Status is `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
  `/search` (no trailing slash) returns the same 404 title and heading.
- **Index directory.** Open `/pagefind/`.
  Status is `404` with the same 404 title and heading as `/search/`.
- **Proof.** Capture `/` with no Search control.
  Keep a screenshot that shows the `Douglas Jarquin` header and `Main menu` links `Home`, `About`, `Blog`, and `Notes`.
  Capture `/pagefind/pagefind-entry.json` showing `version` `1.5.2` and `page_count` `10`.

## Gotchas

- The live `Main menu` is `Home`, `About`, `Blog`, and `Notes`.
  There is no Search control in the header or footer, so a keyboard shortcut is not an entry point.
- `mise run build` writes the search index under `/pagefind/`.
  `mise run preview` is the local way to open those files.
  Preview still has no Search control, so it does not open a search dialog.
- `mise run dev` does not provide a working search surface.
  `mise run dev` at `http://localhost:4321/pagefind/pagefind.js` returns status `404` with the site 404 title and heading.
- `/pagefind/pagefind.js` and `/pagefind/pagefind-entry.json` are files, not HTML pages.
  The `Douglas Jarquin` site header is not present.
  `/pagefind/` (the directory URL) is the site 404 page, not a listing of those files.
- HTML pages observed on the live site use a trailing slash.
  Index files do not.
  `/search/` and `/search` both return the site 404 page.
- `mise run test` does not cover these pages or index files.
  It checks AI Catalog fixture slugs, so none of the rows above are `automated`.
