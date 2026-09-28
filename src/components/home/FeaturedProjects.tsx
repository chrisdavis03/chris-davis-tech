import Link from "next/link"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { FadeIn } from "@/components/animations/FadeIn"
import { getFeaturedProjects } from "@/lib/projects"

export function FeaturedProjects() {
  const projects = getFeaturedProjects()

  return (
    <section className="py-12">
      <FadeIn>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold tracking-tight">Featured Projects</h2>
          <Link href="/projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            View all →
          </Link>
        </div>
      </FadeIn>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delay={i * 0.1}>
            <Link href={`/projects/${project.slug}`}>
              <Card>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </Card>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
