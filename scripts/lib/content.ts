import { existsSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

export function walkFiles(dir: string, predicate?: (fileName: string) => boolean): string[] {
	if (!existsSync(dir)) return [];
	const files: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) files.push(...walkFiles(path, predicate));
		else if (!predicate || predicate(entry.name)) files.push(path);
	}
	return files;
}

export function walkMarkdownFiles(dir: string): string[] {
	return walkFiles(dir, (name) => name.endsWith(".md") || name.endsWith(".mdx"));
}

export function extractFrontmatter(source: string): string {
	return source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
}

export function contentId(baseDir: string, file: string): string {
	let id = relative(baseDir, file)
		.replace(/\.mdx?$/, "")
		.split(/[\\/]/)
		.join("/");
	// Astro's glob loader uses the directory as the id for index.md.
	if (id.endsWith("/index")) id = id.slice(0, -"/index".length);
	else if (id === "index") id = "";
	return id;
}
