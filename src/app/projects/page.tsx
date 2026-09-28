import type { Metadata } from "next"
import Link from "next/link"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { FadeIn } from "@/components/animations/FadeIn"
import { getAllProjects } from "@/lib/projects"
import { formatDate } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected software engineering projects.",
}

export default function ProjectsPage() {
  const projects = getAllProjects()

  return (
    <>
      <SectionHeading
        title="Projects"
        description="A collection of things I've built."
      />
      <div className="space-y-4">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delay={i * 0.05}>
            <Link href={`/projects/${project.slug}`}>
              <Card>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                  <time
                    dateTime={project.date}
                    className="shrink-0 text-xs text-muted-foreground"
                  >
                    {formatDate(project.date)}
                  </time>
                </div>
              </Card>
            </Link>
          </FadeIn>
        ))}
      </div>
    </>
  )
}
