import { compileMDX } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"
import rehypePrettyCode from "rehype-pretty-code"
import type { Root, ElementContent, RootContent } from "hast"
import Link from "next/link"
import { cn, createSlugger } from "@/lib/utils"
import { remarkMermaid } from "@/lib/remark-mermaid"
import { Diagram } from "./Diagram"

type HastNode = Root | RootContent | ElementContent

function extractText(node: HastNode): string {
  if (node.type === "text") return node.value
  if ("children" in node) return node.children.map(extractText).join("")
  return ""
}

/**
 * Stamp an id on every h2/h3 so the TOC can deep-link to it. The slugger is
 * created inside the transformer (not at module scope) so each compiled
 * document dedupes from a clean slate, and it walks the tree in document
 * order — the same order getTableOfContents scans the raw source, so a
 * repeated heading gets the same -1/-2 suffix on both sides. Note this walks
 * ALL h2/h3 in the hast tree, including setext or list-nested headings the
 * line scanner in toc.ts can't see; this side is the source of truth for
 * ids, and on such posts its dedupe counter runs ahead of the TOC's.
 */
function rehypeHeadingIds() {
  return (tree: Root) => {
    const slug = createSlugger()
    const visit = (node: HastNode) => {
      if (
        node.type === "element" &&
        (node.tagName === "h2" || node.tagName === "h3")
      ) {
        node.properties.id = slug(extractText(node))
      }
      if ("children" in node) node.children.forEach(visit)
    }
    visit(tree)
  }
}

/**
 * A link is external when it leaves the site. `//example.com` is protocol
 * relative and `/projects` is a path, so both stay on `next/link`.
 */
function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href) || href.startsWith("mailto:")
}

const components = {
  h1: ({ children, ...props }: React.ComponentProps<"h1">) => (
    <h1 className="mt-8 mb-4 text-3xl font-bold tracking-tight" {...props}>
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: React.ComponentProps<"h2">) => (
    <h2 className="mt-8 mb-3 text-2xl font-bold tracking-tight" {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: React.ComponentProps<"h3">) => (
    <h3 className="mt-6 mb-2 text-xl font-semibold tracking-tight" {...props}>
      {children}
    </h3>
  ),
  p: ({ children, ...props }: React.ComponentProps<"p">) => (
    <p className="mb-4 leading-relaxed text-foreground" {...props}>
      {children}
    </p>
  ),
  ul: ({ children, ...props }: React.ComponentProps<"ul">) => (
    <ul
      className="mb-4 list-disc space-y-1 pl-6 text-foreground marker:text-muted-foreground"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: React.ComponentProps<"ol">) => (
    <ol
      className="mb-4 list-decimal space-y-1 pl-6 text-foreground marker:text-muted-foreground"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: React.ComponentProps<"li">) => (
    <li className="leading-relaxed text-foreground" {...props}>
      {children}
    </li>
  ),
  /**
   * The chip styling below is for *inline* code. A fenced block renders as
   * `<pre><code>`, and that inner `code` hits this same override, so
   * globals.css resets it with a `pre code` rule. Language-less fences carry
   * no data attributes at all, which rules out deciding this from props.
   */
  code: ({ children, ...props }: React.ComponentProps<"code">) => (
    <code
      className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
      {...props}
    >
      {children}
    </code>
  ),
  /**
   * `pre` props are spread through deliberately: rehype-pretty-code puts the
   * Shiki theme's background colour in an inline `style` on this element and
   * adds `tabIndex={0}` so the scrollable region is keyboard reachable.
   * Dropping them would strip the syntax highlighting background.
   */
  pre: ({ children, className, ...props }: React.ComponentProps<"pre">) => (
    <pre
      className={cn(
        "mb-4 overflow-x-auto rounded-lg border border-border p-4 font-mono text-sm",
        className
      )}
      {...props}
    >
      {children}
    </pre>
  ),
  a: ({ href = "", children, ...props }: React.ComponentProps<"a">) => {
    if (isExternalHref(href)) {
      return (
        <a
          href={href}
          className="text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
        </a>
      )
    }

    return (
      <Link
        href={href}
        className="text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
        {...props}
      >
        {children}
      </Link>
    )
  },
  blockquote: ({ children, ...props }: React.ComponentProps<"blockquote">) => (
    <blockquote
      className="my-4 border-l-2 border-border pl-4 italic text-muted-foreground"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: (props: React.ComponentProps<"hr">) => (
    <hr className="my-8 border-border" {...props} />
  ),
  table: ({ children, ...props }: React.ComponentProps<"table">) => (
    <div className="mb-4 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }: React.ComponentProps<"th">) => (
    <th className="border border-border bg-muted px-3 py-2 text-left font-semibold" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }: React.ComponentProps<"td">) => (
    <td className="border border-border px-3 py-2" {...props}>
      {children}
    </td>
  ),
  /**
   * Target of the remark-mermaid plugin: ```mermaid fences arrive here as
   * `<Diagram source="..." />` and render to static SVG on the server.
   */
  Diagram,
}

interface MDXContentProps {
  source: string
}

/**
 * Compiles an MDX string to React and renders it with the site typography.
 *
 * GitHub Flavored Markdown covers tables, strikethrough and task lists;
 * rehype-pretty-code highlights fenced code with Shiki and writes the theme's
 * colours onto the output as inline styles, which is why `pre` spreads props.
 */
export async function MDXContent({ source }: MDXContentProps) {
  const { content } = await compileMDX({
    source,
    components,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkMermaid, remarkGfm],
        // rehypeHeadingIds runs first: it only touches h2/h3, and pretty-code
        // only touches pre/code, but heading ids must exist before any later
        // plugin rewrites the tree. Nested tuple: the bare `[plugin, options]`
        // form registers the options object as a second plugin, which unified
        // rejects at build time.
        rehypePlugins: [rehypeHeadingIds, [rehypePrettyCode, { theme: "github-dark" }]],
      },
    },
  })

  return <article className="max-w-none">{content}</article>
}
