import { FadeIn } from "@/components/animations/FadeIn"
import { siteConfig } from "@/lib/data"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="py-16">
      <FadeIn>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Hi, I&apos;m {siteConfig.name}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          {siteConfig.description}
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium hover:text-muted-foreground transition-colors"
          >
            View projects <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </FadeIn>
    </section>
  )
}
