import type { Metadata } from "next"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Badge } from "@/components/ui/Badge"
import { FadeIn } from "@/components/animations/FadeIn"
import { experience } from "@/lib/data"
import { formatMonthYear } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience and career history.",
}

export default function ExperiencePage() {
  return (
    <>
      <SectionHeading
        title="Experience"
        description="Where I've worked and what I've done."
      />
      <ol className="space-y-8">
        {experience.map((job, i) => (
          <FadeIn key={`${job.company}-${job.startDate}`} delay={i * 0.1}>
            <li className="relative border-l-2 border-border pl-6">
              <span
                aria-hidden
                className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-foreground"
              />
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="font-semibold">{job.role}</h3>
                  <span className="text-sm text-muted-foreground">
                    @ {job.company}
                  </span>
                </div>
                <time
                  dateTime={job.startDate}
                  className="text-xs text-muted-foreground"
                >
                  {formatMonthYear(job.startDate)} —{" "}
                  {job.endDate ? formatMonthYear(job.endDate) : "Present"}
                </time>
                <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                  {job.description.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>
            </li>
          </FadeIn>
        ))}
      </ol>
    </>
  )
}
