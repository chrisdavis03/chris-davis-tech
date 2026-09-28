import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { FadeIn } from "@/components/animations/FadeIn"
import { MDXContent } from "@/components/mdx/MDXContent"
import { getPostBySlug, getAllPosts } from "@/lib/blog"
import { formatDate } from "@/lib/utils"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}

  return {
    title: post.frontmatter.title as string,
    description: post.frontmatter.description as string,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) notFound()

  const { frontmatter, content } = post
  const date = frontmatter.date as string
  // `tags` is optional in frontmatter, so default it the same way the list
  // helpers do rather than letting `.map` throw on an undefined value.
  const tags = (frontmatter.tags as string[] | undefined) ?? []

  return (
    <article>
      <FadeIn>
        <Link
          href="/blog"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          &larr; Blog
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">
          {frontmatter.title as string}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <time dateTime={date}>{formatDate(date)}</time>
          {tags.length > 0 && (
            <>
              <span aria-hidden="true">&middot;</span>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-muted px-2 py-0.5 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </FadeIn>
      <div className="mt-8 border-t border-border pt-8">
        <MDXContent source={content} />
      </div>
    </article>
  )
}
