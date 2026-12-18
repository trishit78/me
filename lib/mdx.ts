import "server-only";
import { compile, run } from "@mdx-js/mdx";
import GithubSlugger from "github-slugger";
import { toString } from "hast-util-to-string";
import type { Element, Root } from "hast";
import * as runtime from "react/jsx-runtime";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import type { VFile } from "vfile";

export type Heading = { id: string; text: string; level: 1 | 2 | 3 };

export async function compileDocument(file: VFile) {
  const headings: Heading[] = [];
  const slugger = new GithubSlugger();
  let words = 0;

  function collectHeadings() {
    return (tree: Root) => {
      visit(tree, "text", node => { words += node.value.match(/\S+/g)?.length ?? 0; });
      visit(tree, "element", (node: Element) => {
        if (!/^h[1-6]$/.test(node.tagName)) return;
        const text = toString(node).trim();
        if (!text) return;
        const id = slugger.slug(text) || slugger.slug("section");
        node.properties.id = id;
        const level = Number(node.tagName.slice(1));
        if (level <= 3) headings.push({ id, text, level: level as Heading["level"] });
      });
    };
  }

  // Only source files committed to the portfolio enter this compiler.
  const compiled = await compile({ path: file.path, value: file.value }, {
    outputFormat: "function-body",
    remarkPlugins: [remarkGfm],
    rehypePlugins: [collectHeadings, [rehypeHighlight, { ignoreMissing: true }]],
  });
  const { default: Content } = await run(compiled, runtime);

  return { Content, headings, minutes: Math.max(1, Math.ceil(words / 220)) };
}
