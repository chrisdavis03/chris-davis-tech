import { Experience, Skill } from "@/types"

export const siteConfig = {
  name: "Chris Davis",
  title: "Software Engineer",
  description:
    "Software engineer with 15+ years of experience in the Media & Entertainment industry driving end-to-end architecture for high-volume video ingest, transcoding, QC, and OTT delivery on AWS. Specializes in aligning infrastructure strategy with business outcomes—cutting millions in annual opex via pipeline redesign and scaling automated QC to 100k+ content minutes/month. Deep hands-on background in distributed orchestration (Temporal, Step Functions, Lambda), infrastructure-as-code (Terraform, Docker), and enterprise media processing (FFmpeg, MediaConvert, Dolby Hybrik).",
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
