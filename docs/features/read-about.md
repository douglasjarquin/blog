# Read About

Read About lets a visitor open `/about/`, see the portrait and bio, follow Now for current status, and follow Uses for the tools list.

## Sub-features

- `about-open` (manual) opens About from each supported entry point.
- `about-render` (manual) shows the portrait, heading, and lead.
- `about-now` (manual) lists the Now teaser on About and opens `/now/`.
- `now-render` (manual) shows the Now heading, last-updated line, and current items.
- `uses-open` (manual) opens Uses from Now, from a direct URL, and from `/tools/`.
- `uses-render` (manual) shows the tools list and the 2024 default-apps link.
- `about-elsewhere` (manual) lists GitHub, LinkedIn, and X.

## How to get to it (user POV)

- Open `/about/` directly.
- From `/`, choose `about me` in the lead.
- Choose `About` in the `Main menu` or footer.
- From `/now/`, choose `About` in the sentence `The short version also lives on About.`
- From About, choose `Now` to open `/now/`.
- Open `/now/` directly.
- From Now, choose `Uses` in the sentence `What I use is on Uses.`
- Open `/uses/` directly.
- Open `/tools/` and follow the redirect link to `/uses/`.

## Driving it with a browser

Preconditions:

- Production-like site is available: live `https://www.douglasjarquin.com`, or this checkout after `mise run deps`, `mise run build`, and `mise run preview`.
- `mise run preview` printed `http://localhost:4321/` in this checkout.
- About, Now, and Uses are static pages. Do not use post draft paths as proof of this feature.

- **Direct URL.** Open `/about/`.
  The document title is `About • Douglas Jarquin`.
  The page heading is `About`.
- **Home entry.** Open `/`.
  Choose the `about me` link in the lead.
  The About page loads.
- **Main menu.** Choose `About` in the `Main menu` (`aria-label="Main menu"`).
  `aria-current="page"` is set on `About`.
  The About page loads again.
- **Footer entry.** Choose `About` in `Footer links`.
  The About page at `/about/` loads.
- **Now return.** Open `/now/`.
  Choose `About` in `The short version also lives on About.`
  The About page loads.
- **Rendered About.** On `/about/`, the portrait is an image with alt `Douglas Jarquin` at `/profile.jpg`.
  `/profile.jpg` returns status `200` and `image/jpeg`.
  The lead is `I'm Doug — an engineer at Zumba, living in Davie, Florida. I like building small, sharp tools, mostly for macOS and the terminal, and writing about what I learn along the way.`
- **Now teaser.** On `/about/`, the `Now` heading is a link to `/now/`.
  The list is `Watching` `Stargate SG-1`, `Playing` `Golf`, `Building` `Pinchos, SF2 Themes`.
  Choose `Now`.
  The Now page loads.
- **Rendered Now.** On `/now/`, the document title is `Now • Douglas Jarquin`.
  The page heading is `Now`.
  The lead is `Keep Clear.`
  The meta line is `Last updated: 2026-09-07 (ET / America/New_York) · Davie, FL`.
  `On lately` repeats `Watching` `Stargate SG-1`, `Playing` `Golf`, `Building` `Pinchos, SF2 Themes`, and adds `Listening` `WWII with Tom Hanks` and `Reading` `The Human Use of Human Beings`.
  `Work` includes `Day job: DevOps`.
- **Uses entry.** On `/now/`, choose `Uses` in `What I use is on Uses.`
  The Uses page at `/uses/` loads.
- **Direct Uses.** Open `/uses/`.
  The document title is `Uses • Douglas Jarquin`.
  The page heading is `Uses`.
- **Tools redirect.** Open `/tools/`.
  Status is `200`.
  The document title is `Redirecting to: /uses/`.
  Choose `Redirecting from /tools/ to /uses/`.
  The Uses page loads.
- **Rendered Uses.** On `/uses/`, the lead is `These are my tools, there are many like them but these are my own.`
  The meta line is `Last updated: 2026-11-11 (ET)`.
  `Editor + terminal` lists `Editor` `Zed` and `Terminal` `herdr`.
  Choose `My default apps of 2024`.
  The post at `/posts/2025/01/01/default-apps/` loads with heading `My default apps of 2024`.
- **Elsewhere.** On `/about/`, `Elsewhere` lists `GitHub` (`https://github.com/douglasjarquin`), `LinkedIn` (`https://www.linkedin.com/in/douglasjarquin/`), and `X` (`https://x.com/douglasjarquin`).
- **Proof.** Capture the populated About page.
  Keep a screenshot that shows the `Douglas Jarquin` header, the portrait, heading `About`, and the lead.

## Gotchas

- The live `Main menu` is `Home`, `About`, `Blog`, and `Notes`.
  Now and Uses are not menu items.
  On `/now/` and `/uses/`, no `Main menu` link has `aria-current="page"`.
- `aria-current="page"` is set on `About` only for paths under `/about/`.
- The home lead `see what I've been up to` is not a link.
  Home reaches this feature only through `about me` and through `About` in the `Main menu` or footer.
- Uses has no link back to Now.
  Return with `About` in the `Main menu` or footer, or open `/now/` directly.
- There is no Markdown mirror.
  `/about.md`, `/now.md`, and `/uses.md` return status `404`.
  The document title is `Oops! You found a missing page! • Douglas Jarquin`.
  The heading is `404 | Oops something went wrong`.
- `/tools/` is an HTML redirect page with status `200`, not an HTTP 301.
  The body link is `Redirecting from /tools/ to /uses/`.
- HTML About, Now, and Uses URLs observed on the live site use a trailing slash.
- There is no Search control on these pages, so search is not an entry point for this feature.
- `mise run test` does not cover these HTML pages.
  It checks AI Catalog fixture slugs, so none of the rows above are `automated`.
