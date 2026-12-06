import { readdirSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dirname, "..");
const skip = new Set(["node_modules", "dist", ".git", ".astro"]);
const allowed = new Set([".prettierrc.js"]);

function walk(dir: string): string[] {
	const files: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		if (skip.has(entry.name) && dir === root) continue;
		const path = join(dir, entry.name);
		if (entry.isDirectory()) files.push(...walk(path));
		else files.push(path);
	}
	return files;
}

const offenders = walk(root)
	.map((file) => relative(root, file).split(/[\\/]/).join("/"))
	.filter((file) => /\.(?:js|mjs|cjs)$/.test(file) && !allowed.has(file))
	.sort();

if (offenders.length > 0) {
	for (const file of offenders) {
		console.error(
			`FAIL ${file} is hand-written JavaScript. Write it as TypeScript and run it with node.`,
		);
	}
	process.exit(1);
}

console.log("scripts: no hand-written JavaScript");
