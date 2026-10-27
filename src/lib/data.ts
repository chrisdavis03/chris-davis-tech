import { Experience, Skill } from "@/types"

export const siteConfig = {
  name: "Chris Davis",
  title: "Software Engineer",
  description:
    "Software engineer specializing in full-stack development, cloud architecture, and developer tooling.",
  email: "chrisdavis03@gmail.com",
  github: "https://github.com/chrisdavis03",
  linkedin: "https://www.linkedin.com/in/chrisdavis03",
}

export const skills: Skill[] = [
  { name: "TypeScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "Go", category: "Languages" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "AWS", category: "Infrastructure" },
  { name: "Docker", category: "Infrastructure" },
]

export const experience: Experience[] = [
  {
    company: "Acme Corp",
    role: "Senior Software Engineer",
    startDate: "2023-01",
    endDate: null,
    description: [
      "Led migration of monolith to microservices architecture",
      "Built internal developer tools reducing deploy time by 40%",
    ],
    tags: ["TypeScript", "AWS", "Docker"],
  },
  {
    company: "Startup Inc",
    role: "Software Engineer",
    startDate: "2020-06",
    endDate: "2022-12",
    description: [
      "Built and maintained core API serving 1M+ requests/day",
      "Implemented CI/CD pipeline reducing release cycle from weeks to hours",
    ],
    tags: ["Python", "React", "PostgreSQL"],
  },
]
