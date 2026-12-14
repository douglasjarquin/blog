# Read Home

Read Home lets a visitor open `/`, see the greeting, recent posts table, and notes list, and return there from the brand, site title, Main menu, and footer.

## Sub-features

- `home-open` (manual) opens Home from each supported entry point.
- `home-render` (manual) shows the heading, lead, skip link, brand, status line, and footer copyright.
- `home-posts` (manual) lists five recent posts in the Recent rounds table.
- `home-notes` (manual) lists recent notes under the Notes heading.
- `home-missing` (manual) shows the site 404 page for `/home/` and `/index.md`.

## How to get to it (user POV)

- Open `/` directly.
- Choose `DJ` in the header (`title="Home"`).
- Choose `Douglas Jarquin` in the header.
- Choose `Home` in the `Main menu` or footer.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321/` in this checkout.
- Home is a static page. Do not use post draft paths as proof of this feature.

- **Direct URL.** Open `/`.
  The document title is `Home • Douglas Jarquin`.
  The page heading is `Hi there!`.
- **Brand entry.** From `/about/`, choose `DJ` (`title="Home"`).
  The Home page loads.
- **Site title.** From `/posts/`, choose `Douglas Jarquin` in the header.
  The Home page loads.
- **Main menu.** Choose `Home` in the `Main menu` (`aria-label="Main menu"`).
  `aria-current="page"` is set on `Home`.
  The Home page loads again.
- **Footer entry.** Choose `Home` in `Footer links`.
  The Home page at `/` loads.
- **Rendered home.** On `/`, the lead is `I'm Doug and this is my site. I write about web development, programming, and other things I'm interested in. Read about me or see what I've been up to.`
  The `about me` link goes to `/about/`.
  `see what I've been up to` is not a link.
- **Skip and chrome.** `skip to content` is present and targets `#main`.
  The header shows `DJ`, `Douglas Jarquin`, and `🏎️ watching F1`.
  The footer copyright is `© Douglas Jarquin 2026 · Davie, FL`.
- **Posts table.** The `Posts` heading is a link to `/posts/`.
  The table caption is `Recent rounds`.
  Column headers are `No.`, `Post`, and `Date`.
  The rows are `01` `Holding Straws` `12/08/2026`, `02` `Rebuilding a personal site without rewriting the archive` `12/08/2026`, `03` `Positive constraints` `11/12/2026`, `04` `The butt eval` `10/15/2026`, and `05` `Two is one. One is none.` `09/22/2026`.
  The table foot is `Out` `5 posts`.
  The table does not contain `Hello world! (again)` or `My default apps of 2024`.
- **Notes list.** The `Notes` heading is a link to `/notes/`.
  The list contains `Bitcoin price prediction` dated `01/31/2025, 04:11 AM` with body `1 million dollars by 2030.`
  That datetime holds for live and other UTC builds only.
  TODO(verify): a local `mise run build` in America/New_York shows `01/30/2025, 11:11 PM`.
- **Missing home URL.** Open `/home/`.
  Status is `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
  `/index.md` returns the same 404 title and heading.
- **Proof.** Capture the populated Home page.
  Keep a screenshot that shows the `Douglas Jarquin` header, heading `Hi there!`, the `Recent rounds` table, and the Notes list.

## Gotchas

- The live `Main menu` is `Home`, `About`, `Blog`, and `Notes`.
  `aria-current="page"` is set on `Home` only for `/`.
  It is not set on `/about/`, `/posts/`, or `/notes/`.
- There is no Search control on these pages, so search is not an entry point for this feature.
- There is no theme toggle in the header or footer.
- There is no Pinned heading on the live home page.
- `/design-system/` is not linked from Home, the `Main menu`, or the footer.
- There is no `Find me on` list on Home.
  GitHub, LinkedIn, and X are on About.
- The home Posts table lists 5 recent posts.
  The posts feed at `/rss.xml` lists every published post (7 items).
  `Hello world! (again)` and `My default apps of 2024` are on `/posts/` and in the feed, not in the home table.
- There is no Markdown mirror.
  `/index.md` returns status `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
- `/home/` returns the site 404 page.
  The home URL is `/`.
- HTML pages observed on the live site use a trailing slash.
  `/` is the exception.
- `skip to content` is in the document and targets `#main`.
  It is not visible until focused.
- Choosing `about me`, a post title, `Posts`, a note title, or `Notes` leaves Home.
  Those are the Read About, Read a post, and Read a note features, not the rows above.
- The live `/` listing has 1 published note.
- Visible note datetime follows the build timezone.
  Live (UTC) is `01/31/2025, 04:11 AM`.
  TODO(verify): America/New_York HTML datetime is `01/30/2025, 11:11 PM`.
- `mise run test` does not cover this HTML page.
  It checks AI Catalog fixture slugs, so none of the rows above are `automated`.
