import { visit } from "unist-util-visit"
import type { Node } from "unist"

interface CodeNode extends Node {
  lang?: string | null
  value: string
}

/**
 * Converts ```mermaid fenced code blocks into <Diagram source="..." /> MDX
 * elements. Runs in the remark phase, before rehype-pretty-code, so mermaid
 * fences are never syntax-highlighted as ordinary code.
 */
export function remarkMermaid() {
  return (tree: Node) => {
    visit(tree, "code", (node, index, parent) => {
      const code = node as CodeNode
      if (code.lang !== "mermaid" || index == null || !parent) return

      const children = (parent as Node & { children: Node[] }).children
      children[index] = {
        type: "mdxJsxFlowElement",
        name: "Diagram",
        attributes: [
          { type: "mdxJsxAttribute", name: "source", value: code.value },
        ],
        children: [],
        // mdxJsxFlowElement carries fields beyond unist's Node shape.
      } as unknown as Node
    })
  }
}
