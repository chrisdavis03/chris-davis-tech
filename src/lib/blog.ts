import { BlogPost } from "@/types"
import { readMDXFiles, getMDXBySlug } from "./mdx"

export function getAllPosts(): BlogPost[] {
  const files = readMDXFiles("blog")
  return files
    .map(({ slug, frontmatter }) => ({
      slug,
      title: frontmatter.title as string,
      // Optional in frontmatter; BlogIndex calls .toLowerCase() on this, so
      // a missing key must not survive as undefined.
      description: (frontmatter.description as string | undefined) ?? "",
      date: frontmatter.date as string,
      tags: (frontmatter.tags as string[]) || [],
      published: frontmatter.published as boolean | undefined,
    }))
    .filter((post) => post.published !== false)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getLatestPosts(count: number = 3): BlogPost[] {
  return getAllPosts().slice(0, count)
}

export function getPostBySlug(slug: string) {
  return getMDXBySlug("blog", slug)
}
