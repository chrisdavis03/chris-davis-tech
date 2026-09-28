import { Project } from "@/types"
import { readMDXFiles, getMDXBySlug } from "./mdx"

export function getAllProjects(): Project[] {
  const files = readMDXFiles("projects")
  return files
    .map(({ slug, frontmatter }) => ({
      slug,
      title: frontmatter.title as string,
      description: frontmatter.description as string,
      date: frontmatter.date as string,
      tags: (frontmatter.tags as string[]) || [],
      github: frontmatter.github as string | undefined,
      demo: frontmatter.demo as string | undefined,
      image: frontmatter.image as string | undefined,
      featured: frontmatter.featured as boolean | undefined,
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured)
}

export function getProjectBySlug(slug: string) {
  return getMDXBySlug("projects", slug)
}
