import { ProjectCard } from '../components/ProjectCard.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { projects } from '../data/projects.js'

export function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page py-20 sm:py-28">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading id="projects-title" eyebrow="Selected work" title="Projects built around real engineering problems." description="A closer look at applied AI, retrieval, enterprise data, and machine learning systems." />
      </div>
      <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {featuredProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}
      </div>
    </section>
  )
}
