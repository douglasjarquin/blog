import { serializeJsonLd } from "../src/utils/serializeJsonLd.ts";

const out = serializeJsonLd({ text: "</script><script>alert(1)</script>" });

if (out.includes("<")) {
	console.error(
		"FAIL serializeJsonLd in src/utils/serializeJsonLd.ts must replace < with \\u003c so a JSON-LD string cannot close the inline script tag.",
	);
	process.exit(1);
}

if (!out.includes("\\u003c/script>")) {
	console.error(
		"FAIL serializeJsonLd dropped the escaped script closer. Keep the < replacement in src/utils/serializeJsonLd.ts.",
	);
	process.exit(1);
}

console.log("jsonld: < in inline JSON-LD is escaped");
