import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./social-icons"

// TODO(project-manager): swap these placeholders for the real profile URLs.
const socialLinks = [
  { href: "https://github.com", label: "GitHub", Icon: GithubIcon },
  { href: "https://linkedin.com", label: "LinkedIn", Icon: LinkedinIcon },
  { href: "mailto:hello@example.com", label: "Email", Icon: Mail },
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
