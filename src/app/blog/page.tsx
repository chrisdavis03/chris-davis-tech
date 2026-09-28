import type { Metadata } from "next"
import Link from "next/link"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { FadeIn } from "@/components/animations/FadeIn"
import { getAllPosts } from "@/lib/blog"
import { formatDate } from "@/lib/utils"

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
      <div className="space-y-6">
        {posts.map((post, i) => (
          <FadeIn key={post.slug} delay={i * 0.05}>
            <Link href={`/blog/${post.slug}`} className="group block">
              <article className="rounded-lg border border-border p-6 transition-colors group-hover:shadow-sm">
                <time
                  dateTime={post.date}
                  className="text-xs text-muted-foreground"
                >
                  {formatDate(post.date)}
                </time>
                <h2 className="mt-2 text-lg font-semibold transition-colors group-hover:text-muted-foreground">
                  {post.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {post.description}
                </p>
                {post.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Link>
          </FadeIn>
        ))}
      </div>
    </>
  )
}
