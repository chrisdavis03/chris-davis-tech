import type { Metadata } from "next"
import { Mail } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { FadeIn } from "@/components/animations/FadeIn"
import { GithubIcon, LinkedinIcon } from "@/components/layout/social-icons"
import { siteConfig } from "@/lib/data"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Chris Davis.",
}

/** Drop the scheme for display: "https://github.com" -> "github.com". */
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "")
}

/** Shared chrome for each full-card contact link. */
const cardClass =
  "flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:shadow-sm"

export default function ContactPage() {
  return (
    <>
      <SectionHeading title="Contact" description="Let's connect." />
      <FadeIn>
        <div className="space-y-6 text-foreground">
          <p>
            I&apos;m always interested in hearing about new projects, opportunities, or
            just connecting with other engineers. Feel free to reach out through any
            of the channels below.
          </p>
          <ul className="space-y-4">
            <li>
              <a href={`mailto:${siteConfig.email}`} className={cardClass}>
                {/* lucide sets aria-hidden itself when no a11y prop is passed;
                    the adjacent "Email" label already names the link. */}
                <Mail className="h-5 w-5 shrink-0 text-muted-foreground" />
                <span>
                  <span className="block text-sm font-medium">Email</span>
                  <span className="block text-sm break-all text-muted-foreground">
                    {siteConfig.email}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                <GithubIcon
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-muted-foreground"
                />
                <span>
                  <span className="block text-sm font-medium">GitHub</span>
                  <span className="block text-sm break-all text-muted-foreground">
                    {displayUrl(siteConfig.github)}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                <LinkedinIcon
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-muted-foreground"
                />
                <span>
                  <span className="block text-sm font-medium">LinkedIn</span>
                  <span className="block text-sm break-all text-muted-foreground">
                    {displayUrl(siteConfig.linkedin)}
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </FadeIn>
    </>
  )
}
