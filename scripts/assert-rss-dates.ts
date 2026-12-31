import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { contentId, extractFrontmatter, walkMarkdownFiles } from "./lib/content.ts";

const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");
const clock =
	/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} GMT$/;

const failures: string[] = [];
const fail = (message: string) => failures.push(message);

function items(xml: string): { title: string; link: string; pubDate: string }[] {
	return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => {
		const body = match[1] ?? "";
		const field = (name: string) => body.match(new RegExp(`<${name}>([^<]*)</${name}>`))?.[1] ?? "";
		return { title: field("title"), link: field("link"), pubDate: field("pubDate") };
	});
}

const postsXml = existsSync(join(dist, "rss.xml"))
	? readFileSync(join(dist, "rss.xml"), "utf8")
	: "";
const notesXml = existsSync(join(dist, "notes/rss.xml"))
	? readFileSync(join(dist, "notes/rss.xml"), "utf8")
	: "";

if (!postsXml || !notesXml) {
	fail("dist/rss.xml or dist/notes/rss.xml is missing. Run pnpm build, then pnpm test:rss.");
} else {
	const feeds = [
		{ name: "dist/rss.xml", entries: items(postsXml) },
		{ name: "dist/notes/rss.xml", entries: items(notesXml) },
	];
	for (const feed of feeds) {
		if (feed.entries.length === 0) fail(`${feed.name} has no items.`);
		for (const entry of feed.entries) {
			if (!clock.test(entry.pubDate)) {
				fail(
					`${feed.name} pubDate for "${entry.title}" is "${entry.pubDate || "missing"}". Keep a full RFC 822 GMT time. Do not pin one hour: a post date without a timezone follows the build clock. See src/pages/rss.xml.ts and src/pages/notes/rss.xml.ts.`,
				);
			}
		}
	}

	const noteItems = items(notesXml);
	const noteRoot = join(root, "src/content/note");
	for (const file of walkMarkdownFiles(noteRoot)) {
		const matter = extractFrontmatter(readFileSync(file, "utf8"));
		const raw = matter.match(/^publishDate:\s*"([^"]+)"/m)?.[1];
		const id = contentId(noteRoot, file);
		if (!raw) {
			fail(`${id} has no publishDate.`);
			continue;
		}
		const expected = new Date(raw).toUTCString();
		const item = noteItems.find((entry) => entry.link.includes(`/notes/${id}`));
		if (!item) {
			fail(`dist/notes/rss.xml is missing /notes/${id}.`);
			continue;
		}
		if (item.pubDate !== expected) {
			fail(
				`Note ${id} pubDate is "${item.pubDate}", expected "${expected}" from publishDate ${raw}. Pass note.data.publishDate to the feed in src/pages/notes/rss.xml.ts. Do not slice it to a date.`,
			);
		}
	}
}

if (failures.length > 0) {
	for (const failure of failures) console.error(`FAIL ${failure}`);
	process.exit(1);
}

console.log("rss: pubDate values keep a clock, and note instants match their frontmatter");
