import { PeleError, render } from "pele"
import { createHash } from "node:crypto"

interface DiagramProps {
  source: string
}

/**
 * Renders outside the component body: React renders JSX lazily, so a throw
 * during render would escape a try/catch in the component anyway, and the
 * react-hooks/error-boundaries rule forbids constructing JSX inside one.
 *
 * Returns the SVG string on success, or the PeleError on failure.
 */
function renderDiagram(source: string): string | PeleError {
  try {
    return render(source, {
      // Deterministic per-source prefix so SVG ids (accessibility title/desc
      // refs, sankey gradients) don't collide across diagrams on a page.
      idPrefix:
        "d" + createHash("sha1").update(source).digest("hex").slice(0, 8),
      fontFamily: "var(--font-inter), system-ui, sans-serif",
    }).svg
  } catch (error) {
    if (!(error instanceof PeleError)) throw error
    return error
  }
}

/**
 * Renders Mermaid source to a static SVG at build time via Pele.
 *
 * Server-only: Pele's render() is synchronous and needs no DOM, so the SVG
 * ships as markup with no client JS. Diagrams inline into the page, so the
 * `.pele` CSS variables in globals.css theme them and follow dark mode.
 *
 * Errors render as a text child, never innerHTML — PeleError messages embed
 * the diagram source (see https://pele.run/security).
 */
export function Diagram({ source }: DiagramProps) {
  const result = renderDiagram(source)

  if (result instanceof PeleError) {
    return (
      <pre className="mb-4 overflow-x-auto rounded-lg border border-border bg-muted p-4 font-mono text-sm text-red-500">
        {result.message}
      </pre>
    )
  }

  return (
    <figure className="my-6 overflow-x-auto">
      {/* Pele escapes diagram text and never emits scripts or event handlers,
          so inlining its SVG is safe (https://pele.run/security). */}
      <div className="diagram" dangerouslySetInnerHTML={{ __html: result }} />
    </figure>
  )
}
