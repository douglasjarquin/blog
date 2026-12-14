import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const workflow = readFileSync(join(root, ".github/workflows/deploy-pages.yml"), "utf8");
const upload = workflow.split("- name: Upload Pages artifact")[1]?.split(/\n {2}[a-z]/)[0] ?? "";

if (!upload.includes("uses: actions/upload-pages-artifact")) {
	console.error(
		"FAIL .github/workflows/deploy-pages.yml is missing the Upload Pages artifact step.",
	);
	process.exit(1);
}

if (!upload.includes("include-hidden-files: true")) {
	console.error(
		"FAIL Set include-hidden-files: true on the Upload Pages artifact step in .github/workflows/deploy-pages.yml. upload-pages-artifact excludes dot paths, so dist/.well-known/ai-catalog.json would not ship.",
	);
	process.exit(1);
}

console.log("pages: dist/.well-known/ is included in the Pages artifact");
