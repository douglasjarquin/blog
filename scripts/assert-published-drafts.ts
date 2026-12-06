import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, "..");
const postRoot = join(root, "src/content/post");
const dist = join(root, "dist");

type Post = { id: string; draft: boolean; tags: string[] };

function walk(dir: string): string[] {
	const files: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) files.push(...walk(path));
		else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) files.push(path);
	}
	return files;
}

function frontmatter(source: string): string {
	const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	return match?.[1] ?? "";
}

function loadPosts(): Post[] {
	return walk(postRoot).map((file) => {
		const matter = frontmatter(readFileSync(file, "utf8"));
		let id = relative(postRoot, file)
			.replace(/\.mdx?$/, "")
			.split(/[\\/]/)
			.join("/");
		// Astro's glob loader uses the directory as the id for index.md.
		if (id.endsWith("/index")) id = id.slice(0, -"/index".length);
		else if (id === "index") id = "";
		const tags = [...matter.matchAll(/^tags:\s*\[(.*)\]\s*$/gm)].flatMap((match) => {
			const list = match[1];
			if (!list) return [];
			return [...list.matchAll(/"([^"]+)"/g)].flatMap((tag) => {
				const name = tag[1];
				return name ? [name.toLowerCase()] : [];
			});
		});
		return { id, draft: /^draft:\s*true\s*$/m.test(matter), tags };
	});
}

function read(path: string): string {
	return existsSync(path) ? readFileSync(path, "utf8") : "";
}

function xmlText(): string {
	const chunks: string[] = [];
	const visit = (dir: string) => {
		if (!existsSync(dir)) return;
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			const path = join(dir, entry.name);
			if (entry.isDirectory()) visit(path);
			else if (entry.name.endsWith(".xml")) chunks.push(readFileSync(path, "utf8"));
		}
	};
	visit(dist);
	return chunks.join("\n");
}

const failures: string[] = [];
const fail = (message: string) => failures.push(message);
const fix =
	"Filter it in getAllPosts() in src/data/post.ts so data.draft is dropped when import.meta.env.PROD is set.";

if (!existsSync(join(dist, "posts"))) {
	fail("dist/posts is missing. Run pnpm build, then pnpm test:drafts.");
} else {
	const posts = loadPosts();
	const drafts = posts.filter((post) => post.draft);
	const published = posts.filter((post) => !post.draft);
	if (drafts.length === 0) {
		fail(
			"No src/content/post file sets draft: true. Keep an example draft so this check fails when getAllPosts() stops filtering.",
		);
	}
	const rss = read(join(dist, "rss.xml"));
	const llms = read(join(dist, "llms.txt"));
	const catalog = read(join(dist, ".well-known/ai-catalog.json"));
	const sitemap = xmlText();
	const publishedTags = new Set(published.flatMap((post) => post.tags));
	const mentioned = (corpus: string, id: string) => {
		const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		const page = new RegExp(`/posts/${escaped}/(?![A-Za-z0-9._-])`);
		return page.test(corpus) || corpus.includes(`/posts/${id}.md`);
	};

	for (const post of published) {
		const page = join(dist, "posts", post.id, "index.html");
		const markdown = join(dist, "posts", `${post.id}.md`);
		if (!existsSync(page)) {
			fail(`Published post ${post.id} is missing ${relative(root, page)}.`);
		}
		if (!existsSync(markdown)) {
			fail(`Published post ${post.id} is missing ${relative(root, markdown)}.`);
		}
		if (!mentioned(rss, post.id)) fail(`Published post ${post.id} is missing from dist/rss.xml.`);
		if (!mentioned(llms, post.id)) fail(`Published post ${post.id} is missing from dist/llms.txt.`);
		if (!mentioned(catalog, post.id)) {
			fail(`Published post ${post.id} is missing from dist/.well-known/ai-catalog.json.`);
		}
		if (!mentioned(sitemap, post.id)) {
			fail(`Published post ${post.id} is missing from the sitemap.`);
		}
	}

	for (const post of drafts) {
		const page = join(dist, "posts", post.id, "index.html");
		const markdown = join(dist, "posts", `${post.id}.md`);
		const og = join(dist, "og-image", `${post.id}.png`);
		if (existsSync(page))
			fail(`Draft post ${post.id} was published at ${relative(root, page)}. ${fix}`);
		if (existsSync(markdown)) {
			fail(
				`Draft post ${post.id} has a production Markdown mirror at ${relative(root, markdown)}. ${fix}`,
			);
		}
		if (existsSync(og)) {
			fail(`Draft post ${post.id} has a production OG image at ${relative(root, og)}. ${fix}`);
		}
		if (mentioned(rss, post.id)) fail(`Draft post ${post.id} is in dist/rss.xml. ${fix}`);
		if (mentioned(llms, post.id)) fail(`Draft post ${post.id} is in dist/llms.txt. ${fix}`);
		if (mentioned(catalog, post.id)) fail(`Draft post ${post.id} is in the AI Catalog. ${fix}`);
		if (mentioned(sitemap, post.id)) fail(`Draft post ${post.id} is in the sitemap. ${fix}`);
	}

	for (const tag of new Set(
		drafts.flatMap((post) => post.tags).filter((tag) => !publishedTags.has(tag)),
	)) {
		const page = join(dist, "tags", tag, "index.html");
		if (existsSync(page)) {
			fail(
				`Tag "${tag}" is only on draft posts, but ${relative(root, page)} was published. ${fix}`,
			);
		}
	}
}

if (failures.length > 0) {
	for (const failure of failures) console.error(`FAIL ${failure}`);
	process.exit(1);
}

console.log("drafts: production build omits every draft: true post");
