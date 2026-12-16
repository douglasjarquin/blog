---
title: "Rebuilding a personal site without rewriting the archive"
description: "Keep the URLs, the feed, and the archive. Everything visual is fair game to rebuild."
publishDate: "8 Dec 2026"
tags: ["blog"]
draft: false
---

The internet is full of advice about rebuilding sites from scratch. Almost none of it talks about what you're actually destroying when you do.

URLs are the most durable thing you'll ever ship. Every link someone bookmarked, every reference from another site, every tweet that pointed to a post from 2016 – all of it routes to a URL. You change the URL, you break the chain. You break the chain, and ten years of content becomes ten years of 404s.

I rebuilt [douglasjarquin.com](http://douglasjarquin.com) recently. New design, new static site generator, cleaner CSS. The archive stayed intact. This is what that actually involved.

## URLs are a feature, not a side effect

Most people treat URLs as an output of their CMS or framework. They're whatever the tool generates. Slug from the title, maybe a date prefix, maybe a category folder – whatever the defaults are.

That's a mistake.

Your URL structure is a contract with every person who ever linked to you. It's a contract with search engines. It's a contract with your future self, who will probably change tools again in five years and would really prefer not to audit a thousand broken links.

Before you touch anything in a rebuild, write down every URL pattern on the current site. If you publish at `/posts/year/month/slug`, that pattern needs to survive the migration. If it lived at `/blog/slug`, keep it there. The goal isn't to achieve some platonic ideal of URL design – the goal is to not break what exists.

Changing URL structure because the new framework "handles it better" is trading other people's links for your aesthetic preference. Don't do it.

## Content migration is where things go wrong

Migrating content sounds boring, and it is, and that's why people rush it. Big mistake.

A few things that will bite you if you're not careful:

**Markdown doesn't transfer cleanly between tools.** Frontmatter field names change. Some generators use `date`, others use `published_at`, others want `pubDate`. Image paths that worked locally stop working in production. Shortcodes from one system don't exist in another. Run your full archive through the new build pipeline before you do anything else – before you pick fonts, before you touch CSS, before you write a line of new content. Fix the rendering errors first.

**Special characters in old posts.** Curly quotes, en-dashes (the real typographic kind), non-breaking spaces. Export processes from old platforms mangle these constantly. Spot-check posts from different eras of your site – your oldest stuff probably came out of WordPress or Tumblr and has encoding artifacts you've never noticed because the old site handled them gracefully. The new one might not.

**Image references.** If your images lived in `/wp-content/uploads/` and you're moving off WordPress, every inline image reference in every post is about to break. This is tedious to fix and there's no shortcut. Find-and-replace helps when the pattern is consistent; when it isn't, you're doing it by hand.

**Timestamps.** You probably want publication dates to stay accurate. Check that the new system reads and displays them correctly. A rebuild that backdates all your posts to the migration date is embarrassing in a specific, subtle way.

## What's actually safe to redesign

Everything visual. Fonts, colors, spacing, layout – none of that is indexed, none of it is linked, none of it breaks when you change it. Tear it down and rebuild it.

Your navigation structure is mostly safe too, as long as you're not changing URLs to match. You can rename sections, remove dead categories, reorder things. Just don't change where the pages live on the server.

The things that aren't safe: URL patterns (covered above), feed URLs (covered below), and your contact or about page if it's linked from a lot of places. That last one is easy to forget. If `/about` or `/contact` appear in your email signature, your Twitter bio, or anywhere else outside your control, treat them as fixed.

New templates, new components, new JavaScript (or less JavaScript) – all fine. The content is separate from the presentation. That separation is what makes rebuilds possible at all.

## Redirects and feed continuity

Set up redirects before you go live. Not after. Before.

If you changed any URLs despite your best intentions (maybe the old site had a `/blog/` prefix and you dropped it, or you cleaned up a few slugs that were genuinely embarrassing), every one of those old URLs needs a 301 redirect to the new location. A 301 tells browsers and crawlers that the move is permanent. A 302 tells them it's temporary. Use 301s.

Your RSS feed deserves special treatment. A lot of readers still use RSS (more than you think), and the feed URL is often something people have had in their reader for years. If you can keep the feed at the same path, do it. If you can't, at minimum serve a redirect from the old path.

One thing people miss: the feed content itself can break even if the URL stays the same. Readers treat an item as new when its guid changes — which happens if post URLs change, or if the new generator doesn't keep a stable guid. Slightly different HTML with the same guid should not duplicate items. This isn't catastrophic, but it's annoying for your subscribers. Check what the feed outputs before you flip the switch.

Sitemaps matter less in practice than the SEO industry would have you believe, but regenerate yours and submit it anyway. It's a ten-minute task and it gives crawlers a clean starting point.

## Measuring whether it was worth it

This is where people get sloppy – because the answer they want is "yes, obviously, look how much better it looks."

But worth it by what measure?

If you had search traffic before, check it after. Not the day after, not the week after – give it four to six weeks for crawlers to reindex properly. If traffic drops and stays down, something broke. Dig into which URLs are returning 404s or are missing from the index. Search Console (Google's, specifically) will tell you.

Page load times are easy to measure and easy to improve in a rebuild. Run Lighthouse or PageSpeed Insights on the old site before you touch anything. Capture the numbers. Then run the same tests on the new site. If the numbers are worse, you've shipped a regression – no matter how clean the code looks.

The things that are harder to measure: whether the new design helps people actually read more, whether the writing comes across better, whether the site feels like it belongs to you now. You'll know those answers, but they're not in any dashboard.

The rebuild is worth it if the archive survived intact and the new thing is easier to maintain. Everything else is a bonus.

---

A personal site is a long-running project. You're not shipping a product to customers – you're maintaining a record of your thinking over time. Breaking old URLs to make the new version cleaner is like tearing out pages from a notebook because they were written in a different pen.

Keep the URLs. Rebuild everything else.
