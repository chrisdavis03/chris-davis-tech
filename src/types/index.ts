export interface Project {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  github?: string
  demo?: string
  image?: string
  featured?: boolean
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  published?: boolean
}

export interface TocItem {
  id: string
  text: string
  depth: 2 | 3
}

export interface Experience {
  company: string
  role: string
  startDate: string
  endDate: string | null
  description: string[]
  tags: string[]
}

export interface Skill {
  name: string
  category: string
}
