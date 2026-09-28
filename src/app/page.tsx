import { Hero } from "@/components/home/Hero"
import { FeaturedProjects } from "@/components/home/FeaturedProjects"
import { LatestPosts } from "@/components/home/LatestPosts"
import { SkillsOverview } from "@/components/home/SkillsOverview"

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <LatestPosts />
      <SkillsOverview />
    </>
  )
}
