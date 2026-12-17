import type { TocItem } from "@/types"

interface TableOfContentsProps {
  items: TocItem[]
}

export function TableOfContents({ items }: TableOfContentsProps) {
  return (
    <nav aria-label="Table of contents">
      <h2 className="text-sm font-semibold tracking-tight">Contents</h2>
      <ul className="mt-3 space-y-2 border-l border-border pl-4 text-sm">
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "pl-3" : undefined}>
            <a
              href={`#${item.id}`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
