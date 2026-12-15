import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const page = join(root, "dist/tools/index.html");
const failures: string[] = [];
const fix =
	"Keep one redirect from /tools to /uses/ in astro.config.ts. A static build writes dist/tools/index.html as a 0-second meta refresh, not an HTTP 301. Do not add a second /tools/ key; Astro treats /tools and /tools/ as one route.";

let html = "";
try {
	html = readFileSync(page, "utf8");
} catch {
	failures.push(`dist/tools/index.html is missing. Run pnpm build, then pnpm test:tools. ${fix}`);
}

if (html && !html.includes('http-equiv="refresh"') && !html.includes("http-equiv=refresh")) {
	failures.push(`dist/tools/index.html has no meta refresh. ${fix}`);
}
if (html && !html.includes("0;url=/uses/")) {
	failures.push(`dist/tools/index.html does not refresh to /uses/. ${fix}`);
}

const config = readFileSync(join(root, "astro.config.ts"), "utf8");
const redirectBlock = config.match(/redirects:\s*\{([\s\S]*?)\n\t\}/)?.[1] ?? "";
const keys = [...redirectBlock.matchAll(/["'](\/tools\/?)["']/g)].map((match) => match[1]);
const unique = new Set(keys);
if (unique.size > 1) {
	failures.push(`astro.config.ts lists both /tools and /tools/. ${fix}`);
}

if (failures.length > 0) {
	for (const failure of failures) console.error(`FAIL ${failure}`);
	process.exit(1);
}

console.log("tools: /tools/ is a 0-second meta refresh to /uses/");
