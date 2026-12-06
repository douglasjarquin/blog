export function encodeUrnSegment(segment: string): string {
	let out = "";
	for (const char of segment) {
		if (/^[A-Za-z0-9.-]$/.test(char)) {
			out += char;
			continue;
		}
		for (const byte of new TextEncoder().encode(char)) {
			out += `_${byte.toString(16).toUpperCase().padStart(2, "0")}`;
		}
	}
	return out;
}

export const urnSegments = (...parts: string[]) =>
	parts
		.flatMap((part) => part.split("/"))
		.map(encodeUrnSegment)
		.join(":");
