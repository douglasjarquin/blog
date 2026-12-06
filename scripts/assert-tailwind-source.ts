import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const cssDir = join(root, "dist/_astro");
const canaryFiles = [
	"compound-packs/house-rules/tailwind-scan-canary.md",
	"docs/tailwind-scan-canary.md",
	".compound-engineering/tailwind-scan-canary.yaml",
];

const failures: string[] = [];
const fail = (message: string) => failures.push(message);

function walk(dir: string): string[] {
	if (!existsSync(dir)) return [];
	const files: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) files.push(...walk(path));
		else files.push(path);
	}
	return files;
}

function tokenIn(text: string, token: string): boolean {
	const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	return new RegExp(`(?:^|[^A-Za-z0-9_-])${escaped}(?![A-Za-z0-9_-])`).test(text);
}

const cssFiles = walk(cssDir).filter((file) => file.endsWith(".css"));
if (cssFiles.length === 0) {
	fail("dist/_astro has no CSS. Run pnpm build, then pnpm test:tailwind-source.");
} else {
	const css = cssFiles.map((file) => readFileSync(file, "utf8")).join("\n");
	const srcText = walk(join(root, "src"))
		.filter((file) => !/\.(?:css\.map|ttf|woff2?|png|jpe?g|webp|gif|ico)$/.test(file))
		.map((file) => readFileSync(file, "utf8"))
		.join("\n");

	for (const rel of canaryFiles) {
		const path = join(root, rel);
		if (!existsSync(path)) {
			fail(
				`${rel} is missing. Keep one unused Tailwind utility there so a class scan of that directory fails this check.`,
			);
			continue;
		}
		const token = readFileSync(path, "utf8").replace(/#/g, " ").trim().split(/\s+/)[0];
		if (!token || !/^[a-z][a-z0-9-]*$/.test(token)) {
			fail(`${rel} must contain one Tailwind utility name.`);
			continue;
		}
		if (tokenIn(srcText, token)) {
			fail(
				`${token} in ${rel} is also used under src/. Pick an unused utility so this check can see a Tailwind scan leak.`,
			);
			continue;
		}
		if (tokenIn(css, token)) {
			fail(
				`Tailwind emitted .${token} from ${rel}. Keep @source not for that directory in src/styles/global.css. Agent docs are not site classes.`,
			);
		}
	}
}

if (failures.length > 0) {
	for (const failure of failures) console.error(`FAIL ${failure}`);
	process.exit(1);
}

console.log("tailwind: agent docs did not add utilities to the production CSS");
