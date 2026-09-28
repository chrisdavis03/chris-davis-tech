import Link from "next/link"
import { FadeIn } from "@/components/animations/FadeIn"
import { getLatestPosts } from "@/lib/blog"
import { formatDate } from "@/lib/utils"

export function LatestPosts() {
  const posts = getLatestPosts(3)

  return (
    <section className="py-12">
      <FadeIn>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold tracking-tight">Latest Posts</h2>
          <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            View all →
          </Link>
        </div>
      </FadeIn>
      <div className="space-y-4">
        {posts.map((post, i) => (
          <FadeIn key={post.slug} delay={i * 0.1}>
            <Link href={`/blog/${post.slug}`} className="block group">
              <article className="rounded-lg border border-border p-4 transition-colors group-hover:shadow-sm">
                <time dateTime={post.date} className="text-xs text-muted-foreground">
                  {formatDate(post.date)}
                </time>
                <h3 className="mt-1 font-medium group-hover:text-muted-foreground transition-colors">
                  {post.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {post.description}
                </p>
              </article>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
