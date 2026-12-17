import type { TocItem } from "@/types"
import { createSlugger } from "./utils"

// ATX headings only (## / ###); setext and h1/h4+ are out of scope for the TOC.
const HEADING_RE = /^(#{2,3})\s+(.+?)\s*#*\s*$/
// CommonMark allows up to 3 leading spaces on a fence; longer runs are code.
// Open/close lengths are not matched (a ``` line closes a ```` open, which
// CommonMark forbids) — mismatched fences don't occur in the current posts.
const FENCE_RE = /^\s{0,3}(`{3,}|~{3,})/

/**
 * Strip inline markdown so TOC text matches what the rendered heading shows:
 * the hast text extraction on the render side never sees the markers either.
 */
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim()
}

/**
 * Extract h2/h3 headings from raw MDX for the table of contents.
 *
 * Line-based rather than a full markdown parse, so this assumes ATX ##/###
 * headings at line start in top-level prose — all the current posts use.
 * Setext headings and headings nested in list items are invisible here but
 * still get ids from rehypeHeadingIds (and advance its dedupe counter), so
 * on such a post a TOC entry would be missing or a repeated heading's -1
 * suffix could disagree with the rendered id. Accepted because the failure
 * is a stale anchor, not broken rendering. Heading ids are slugged with the
 * same createSlugger semantics as the rehype plugin in MDXContent, and both
 * walk the document top to bottom — so for ATX-in-prose headings anchor
 * links and heading ids agree even when a post repeats a heading.
 */
export function getTableOfContents(source: string): TocItem[] {
  const items: TocItem[] = []
  const slug = createSlugger()
  let fenceChar: string | null = null

  for (const line of source.split("\n")) {
    const fence = FENCE_RE.exec(line)
    if (fence) {
      const char = fence[1][0]
      if (fenceChar === null) fenceChar = char
      else if (fenceChar === char) fenceChar = null
      continue
    }
    if (fenceChar !== null) continue

    const heading = HEADING_RE.exec(line)
    if (!heading) continue

    const text = stripInlineMarkdown(heading[2])
    if (!text) continue
    items.push({ id: slug(text), text, depth: heading[1].length as 2 | 3 })
  }

  return items
}
