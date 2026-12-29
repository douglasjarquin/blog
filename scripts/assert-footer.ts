import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";

const dist = join(import.meta.dirname, "../dist");
const page = join(dist, "index.html");
const html = readFileSync(page, "utf8");
const buildYear = String(statSync(page).mtime.getFullYear());
const fallback = html.match(/<span data-copyright-year>(\d{4})<\/span>/)?.[1];
assert.equal(fallback, buildYear, "Expected the rendered fallback to match the build year");

const script = html.match(/<script type="module" src="(\/_astro\/Footer\.[^/"]+\.js)">/)?.[1];
assert.ok(script, "Expected an external footer module");
const footerModule = readFileSync(join(dist, script), "utf8");

for (const visitorDate of [new Date(2027, 0, 1), new Date(2041, 0, 1)]) {
	const stamp = { textContent: "2025" };
	runInNewContext(footerModule, {
		Date: class {
			getFullYear() {
				return visitorDate.getFullYear();
			}
		},
		document: {
			querySelectorAll(selector: string) {
				assert.equal(selector, "[data-copyright-year]");
				return [stamp];
			},
		},
	});
	assert.equal(stamp.textContent, String(visitorDate.getFullYear()));
}
