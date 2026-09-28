import { FadeIn } from "@/components/animations/FadeIn"
import { Badge } from "@/components/ui/Badge"
import { skills } from "@/lib/data"

export function SkillsOverview() {
  const categories = [...new Set(skills.map((s) => s.category))]

  return (
    <section className="py-12">
      <FadeIn>
        <h2 className="text-xl font-semibold tracking-tight mb-6">Skills</h2>
      </FadeIn>
      <div className="space-y-4">
        {categories.map((category, i) => (
          <FadeIn key={category} delay={i * 0.1}>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill) => (
                    <Badge key={skill.name}>{skill.name}</Badge>
                  ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
