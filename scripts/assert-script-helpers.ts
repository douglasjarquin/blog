import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const scriptsDir = join(root, "scripts");

const duplicatedHelpers: [RegExp, string][] = [
	[/^\s*function\s+walk\s*\(/m, "function walk("],
	[/^\s*function\s+frontmatter\s*\(/m, "function frontmatter("],
	[/^\s*function\s+contentId\s*\(/m, "function contentId("],
];

const failures: string[] = [];

for (const entry of readdirSync(scriptsDir, { withFileTypes: true })) {
	if (!entry.isFile() || !entry.name.startsWith("assert-") || !entry.name.endsWith(".ts")) continue;
	if (entry.name === "assert-no-handwritten-js.ts" || entry.name === "assert-script-helpers.ts") {
		continue;
	}
	const source = readFileSync(join(scriptsDir, entry.name), "utf8");
	for (const [pattern, label] of duplicatedHelpers) {
		if (pattern.test(source)) {
			failures.push(
				`scripts/${entry.name} defines local ${label}. Import walkMarkdownFiles, extractFrontmatter, or contentId from ./lib/content.ts instead.`,
			);
		}
	}
}

if (failures.length > 0) {
	for (const failure of failures) console.error(`FAIL ${failure}`);
	process.exit(1);
}

console.log("scripts: assert scripts share content helpers from scripts/lib/content.ts");
