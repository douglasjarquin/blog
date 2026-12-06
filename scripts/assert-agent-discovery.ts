import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, "..");
const dist = join(root, "dist");
const iso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

const failures: string[] = [];
const fail = (message: string) => failures.push(message);

function walk(dir: string, suffix: string): string[] {
	if (!existsSync(dir)) return [];
	const files: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) files.push(...walk(path, suffix));
		else if (entry.name.endsWith(suffix)) files.push(path);
	}
	return files;
}

function links(html: string): string[] {
	return [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0]);
}

function attr(tag: string, name: string): string | undefined {
	const match = tag.match(new RegExp(`\\s${name}=(["'])(.*?)\\1`, "i"));
	return match?.[2];
}

if (!existsSync(join(dist, "index.html"))) {
	fail("dist/index.html is missing. Run pnpm build, then pnpm test:agent-discovery.");
} else {
	const mirrors = [...walk(join(dist, "posts"), ".md"), ...walk(join(dist, "notes"), ".md")];
	if (mirrors.length === 0) {
		fail(
			"No Markdown mirrors in dist/. The production build should emit one .md file per published post and note.",
		);
	}

	for (const file of mirrors) {
		const text = readFileSync(file, "utf8");
		const published = [...text.matchAll(/^Published: (.+)$/gm)].map((match) => match[1]);
		const value = published[0];
		if (published.length !== 1 || !value || !iso.test(value)) {
			fail(
				`${relative(root, file)} Published line is ${value ? `"${value}"` : "missing"}. Use publishDate.toISOString() in src/data/markdown.ts. Do not slice it to a date.`,
			);
		}
	}

	for (const file of walk(dist, ".html")) {
		const html = readFileSync(file, "utf8");
		if (!html.includes("<html")) continue;
		const tags = links(html);
		const llms = tags.filter(
			(tag) =>
				attr(tag, "href") === "/llms.txt" &&
				attr(tag, "rel") === "llms-txt" &&
				attr(tag, "type") === "text/plain",
		);
		if (llms.length !== 1) {
			fail(
				`${relative(root, file)} must link /llms.txt with rel="llms-txt" and type="text/plain" in src/components/BaseHead.astro. rel="alternate" type="text/markdown" is only the page's own Markdown mirror.`,
			);
		}
		const markdownAlts = tags.filter(
			(tag) => attr(tag, "rel") === "alternate" && attr(tag, "type") === "text/markdown",
		);
		const mirrorPath = file.endsWith("/index.html")
			? `${file.slice(0, -"/index.html".length)}.md`
			: "";
		const expectsMirror = mirrorPath !== "" && existsSync(mirrorPath);
		if (expectsMirror) {
			const href = `/${relative(dist, mirrorPath).split(/[\\/]/).join("/")}`;
			const match = markdownAlts.filter((tag) => attr(tag, "href") === href);
			if (markdownAlts.length !== 1 || match.length !== 1) {
				fail(
					`${relative(root, file)} must have exactly one Markdown alternate, href="${href}". Keep llms.txt on rel="llms-txt" in src/components/BaseHead.astro.`,
				);
			}
		} else if (markdownAlts.length !== 0) {
			fail(
				`${relative(root, file)} has a Markdown alternate and no mirror. llms.txt belongs on rel="llms-txt" in src/components/BaseHead.astro, not rel="alternate" type="text/markdown".`,
			);
		}
	}
}

if (failures.length > 0) {
	for (const failure of failures) console.error(`FAIL ${failure}`);
	process.exit(1);
}

console.log("agent discovery: Markdown timestamps and llms.txt link match the built pages");
