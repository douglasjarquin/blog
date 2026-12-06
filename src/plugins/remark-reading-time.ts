import type { Root } from "mdast";
import { toString as mdastToString } from "mdast-util-to-string";
import getReadingTime from "reading-time";
import type { Transformer } from "unified";

export function remarkReadingTime(): Transformer<Root, Root> {
	return (tree, file) => {
		const textOnPage = mdastToString(tree);
		const readingTime = getReadingTime(textOnPage);
		const data = file.data as { astro: { frontmatter: { readingTime?: string } } };
		data.astro.frontmatter.readingTime = readingTime.text;
	};
}
