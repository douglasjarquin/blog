import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const file = process.argv[2];
if (!file) {
	console.error("usage: node scripts/validate-ai-catalog.ts <ai-catalog.json>");
	process.exit(2);
}

const schema = JSON.parse(
	readFileSync(new URL("./schemas/ai-catalog.schema.json", import.meta.url), "utf8"),
) as object;
const catalog = JSON.parse(readFileSync(file, "utf8")) as { entries: unknown[] };

const ajv = new Ajv2020({ allErrors: true, allowUnionTypes: true });
addFormats(ajv);
const validate = ajv.compile(schema);

if (validate(catalog)) {
	console.log(`${file}: valid AI Catalog (${catalog.entries.length} entries)`);
} else {
	console.error(`${file}: invalid AI Catalog`);
	for (const error of validate.errors ?? []) {
		console.error(`  ${error.instancePath || "/"} ${error.message}`);
	}
	process.exit(1);
}
