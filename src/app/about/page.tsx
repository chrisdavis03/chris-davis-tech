import type { Metadata } from "next"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Badge } from "@/components/ui/Badge"
import { FadeIn } from "@/components/animations/FadeIn"
import { skills } from "@/lib/data"

export const metadata: Metadata = {
  title: "About",
  description: "About Chris Davis — software engineer, builder, thinker.",
}

export default function AboutPage() {
  // Derive the category list from the data so adding a skill in `data.ts`
  // needs no edit here. Order follows first appearance, which keeps the
  // sections stable without hardcoding an order in a second place.
  const categories = [...new Set(skills.map((s) => s.category))]

  return (
    <>
      <SectionHeading title="About" description="A bit about me and what I do." />
      <div className="space-y-8">
        <FadeIn>
          <div className="space-y-4 text-foreground">
            <p>
              I&apos;m a software engineer with a passion for building reliable, well-crafted
              software. I enjoy working across the stack — from designing APIs and data
              models to building polished user interfaces.
            </p>
            <p>
              Currently, I&apos;m focused on full-stack development with TypeScript, React,
              and cloud infrastructure. I care about developer experience, code quality,
              and building tools that make teams more productive.
            </p>
            <p>
              When I&apos;m not coding, you can find me reading about system design,
              contributing to open source, or exploring new technologies.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div>
            <h2 className="mb-4 text-xl font-semibold tracking-tight">
              Skills &amp; Technologies
            </h2>
            <div className="space-y-4">
              {categories.map((category) => (
                <section key={category}>
                  <h3 className="mb-2 text-sm font-medium text-muted-foreground">
                    {category}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {skills
                      .filter((s) => s.category === category)
                      .map((skill) => (
                        <li key={skill.name}>
                          <Badge>{skill.name}</Badge>
                        </li>
                      ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </>
  )
}
