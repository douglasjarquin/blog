import { existsSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { contentId, extractFrontmatter, walkMarkdownFiles } from "./lib/content.ts";

const root = join(import.meta.dirname, "..");
const postRoot = join(root, "src/content/post");
const dist = join(root, "dist");
const failures: string[] = [];
const fail = (message: string) => failures.push(message);

if (!existsSync(join(dist, "posts"))) {
	fail("dist/posts is missing. Run pnpm build, then pnpm test:og.");
} else {
	for (const file of walkMarkdownFiles(postRoot)) {
		const matter = extractFrontmatter(readFileSync(file, "utf8"));
		if (/^draft:\s*true\s*$/m.test(matter)) continue;
		const id = contentId(postRoot, file);
		const custom = matter.match(/^ogImage:\s*"([^"]+)"/m)?.[1];
		const expected = custom ?? `/og-image/${id}.png`;
		const page = join(dist, "posts", id, "index.html");
		if (!existsSync(page)) {
			fail(`Published post ${id} is missing ${relative(root, page)}.`);
			continue;
		}
		const html = readFileSync(page, "utf8");
		const og = html.match(/<meta[^>]*property="og:image"[^>]*>/i)?.[0] ?? "";
		const jsonLd =
			html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)?.[1] ?? "";
		if (!og.includes(expected)) {
			fail(
				`Post ${id} og:image does not use ${expected}. Set socialImage in src/layouts/BlogPost.astro to ogImage or /og-image/<id>.png. Do not fall back to /social-card.png.`,
			);
		}
		if (!jsonLd.includes(expected)) {
			fail(
				`Post ${id} JSON-LD image does not use ${expected}. Set image in postStructuredData (src/utils/structuredData.ts) to the same path.`,
			);
		}
		if (!custom && !existsSync(join(dist, "og-image", `${id}.png`))) {
			fail(`Post ${id} is missing dist/og-image/${id}.png.`);
		}
	}
}

if (failures.length > 0) {
	for (const failure of failures) console.error(`FAIL ${failure}`);
	process.exit(1);
}

console.log("og: published posts advertise their generated Open Graph image");
