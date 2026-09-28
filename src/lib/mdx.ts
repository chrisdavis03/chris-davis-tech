import fs from "fs"
import path from "path"
import matter from "gray-matter"

const contentDirectory = path.join(process.cwd(), "content")

export function readMDXFiles(directory: string) {
  const dirPath = path.join(contentDirectory, directory)
  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith(".mdx"))

  return files.map((file) => {
    const slug = file.replace(/\.mdx$/, "")
    const filePath = path.join(dirPath, file)
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(fileContent)

    return { slug, frontmatter: data, content }
  })
}

export function getMDXBySlug(directory: string, slug: string) {
  const dirPath = path.join(contentDirectory, directory)
  const filePath = path.join(dirPath, `${slug}.mdx`)

  if (!fs.existsSync(filePath)) {
    return null
  }

  const fileContent = fs.readFileSync(filePath, "utf-8")
  const { data, content } = matter(fileContent)

  return { slug, frontmatter: data, content }
}
