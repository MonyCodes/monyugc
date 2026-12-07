import { Nav } from "@/components/site/nav"
import { Hero } from "@/components/site/hero"
import { Stats } from "@/components/site/stats"
import { LogoWall } from "@/components/site/logo-wall"
import { ProjectsCoverflow } from "@/components/site/projects-coverflow"
import { Reels } from "@/components/site/reels"
import { Testimonials } from "@/components/site/testimonials"
import { CaseStudy } from "@/components/site/case-study"
import { Collab } from "@/components/site/collab"
import { Footer } from "@/components/site/footer"

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <LogoWall />
        <ProjectsCoverflow />
        <Reels />
        <Testimonials />
        <CaseStudy />
        <Collab />
      </main>
      <Footer />
    </>
  )
}
