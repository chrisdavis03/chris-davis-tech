import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { FadeIn } from "@/components/animations/FadeIn"
import { MDXContent } from "@/components/mdx/MDXContent"
import { TableOfContents } from "@/components/blog/TableOfContents"
import { getPostBySlug, getAllPosts } from "@/lib/blog"
import { getTableOfContents } from "@/lib/toc"
import { cn, formatDate } from "@/lib/utils"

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
  const toc = getTableOfContents(content)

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
        {/* The 2-column grid only exists to hold the TOC aside — without it
            (posts with no h2/h3) the grid would leave an empty 14rem gutter
            squeezing the prose, so classes stay conditional on toc.length. */}
        <div
          className={cn(
            toc.length > 0 &&
              "lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-10"
          )}
        >
          <MDXContent source={content} />
          {toc.length > 0 && (
            // self-start keeps the column content-height; a stretched (default)
            // grid item would give sticky nothing to stick within.
            <aside className="hidden self-start lg:sticky lg:top-8 lg:block">
              <TableOfContents items={toc} />
            </aside>
          )}
        </div>
      </div>
    </article>
  )
}
