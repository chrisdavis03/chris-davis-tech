import { Mail } from "lucide-react"
import { siteConfig } from "@/lib/data"
import { GithubIcon, LinkedinIcon } from "./social-icons"

const socialLinks = [
  { href: siteConfig.github, label: "GitHub", Icon: GithubIcon },
  { href: siteConfig.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: `mailto:${siteConfig.email}`, label: "Email", Icon: Mail },
]

export function Footer() {
  return (
    <footer className="mx-auto max-w-3xl border-t border-border px-6 py-12">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Chris Davis
        </p>
        <ul className="flex gap-4">
          {socialLinks.map(({ href, label, Icon }) => {
            // Only web links open in a new tab; a mailto: link must stay in place.
            const isExternal = href.startsWith("http")

            return (
              <li key={href}>
                <a
                  href={href}
                  {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">{label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
