import type { Metadata } from "next"
import { Suspense } from "react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { FadeIn } from "@/components/animations/FadeIn"
import { BlogIndex } from "@/components/blog/BlogIndex"
import { getAllPosts } from "@/lib/blog"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts on software engineering, architecture, and developer tooling.",
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
      <SectionHeading
        title="Blog"
        description="Thoughts on software engineering and developer tooling."
      />
      {/* One FadeIn for the whole index — per-card FadeIn would re-trigger on
          every search keystroke. Suspense is required because BlogIndex reads
          useSearchParams, which must sit inside a boundary to prerender. */}
      <FadeIn>
        <Suspense fallback={null}>
          <BlogIndex posts={posts} />
        </Suspense>
      </FadeIn>
    </>
  )
}
