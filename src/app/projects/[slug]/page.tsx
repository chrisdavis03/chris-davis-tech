import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { FadeIn } from "@/components/animations/FadeIn"
import { Badge } from "@/components/ui/Badge"
import { MDXContent } from "@/components/mdx/MDXContent"
import { GithubIcon } from "@/components/layout/social-icons"
import { getProjectBySlug, getAllProjects } from "@/lib/projects"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const projects = getAllProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  return {
    title: project.frontmatter.title as string,
    description: project.frontmatter.description as string,
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) notFound()

  const { frontmatter, content } = project
  // `tags` is optional in frontmatter, so default it the same way the list
  // helpers do rather than letting `.map` throw on an undefined value.
  const tags = (frontmatter.tags as string[] | undefined) ?? []

  return (
    <article>
      <FadeIn>
        <Link
          href="/projects"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          &larr; Projects
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">
          {frontmatter.title as string}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {frontmatter.description as string}
        </p>
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        )}
        {(frontmatter.github || frontmatter.demo) && (
          <div className="mt-4 flex flex-wrap gap-4">
            {frontmatter.github && (
              <a
                href={frontmatter.github as string}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                Source
              </a>
            )}
            {frontmatter.demo && (
              <a
                href={frontmatter.demo as string}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
        )}
      </FadeIn>
      <div className="mt-8 border-t border-border pt-8">
        <MDXContent source={content} />
      </div>
    </article>
  )
}
