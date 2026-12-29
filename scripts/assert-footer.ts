import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";

const dist = join(import.meta.dirname, "../dist");
const html = readFileSync(join(dist, "index.html"), "utf8");
assert.match(html, /<span data-copyright-year>\d{4}<\/span>/);
const script = html.match(/<script type="module" src="(\/_astro\/Footer\.[^/"]+\.js)">/)?.[1];
assert.ok(script, "Expected an external footer module");

const stamp = { textContent: "2026" };
runInNewContext(readFileSync(join(dist, script), "utf8"), {
	Date: class {
		getFullYear() {
			return 2027;
		}
	},
	document: {
		querySelectorAll(selector: string) {
			assert.equal(selector, "[data-copyright-year]");
			return [stamp];
		},
	},
});
assert.equal(stamp.textContent, "2027");
