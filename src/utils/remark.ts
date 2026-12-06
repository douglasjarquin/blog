import { h as _h, type Properties } from "hastscript";
import type { Node, Paragraph as P, RootContent } from "mdast";
import type { Directives } from "mdast-util-directive";

declare module "mdast" {
	interface ParagraphData {
		hName?: string | undefined;
		hProperties?: Properties | undefined;
	}
}

export function isNodeDirective(node: Node): node is Directives {
	return (
		node.type === "containerDirective" ||
		node.type === "leafDirective" ||
		node.type === "textDirective"
	);
}

export function h(el: string, attrs: Properties = {}, children: RootContent[] = []): P {
	const { properties, tagName } = _h(el, attrs);
	return {
		children: children as P["children"],
		data: { hName: tagName, hProperties: properties },
		type: "paragraph",
	};
}
