import { ProjectCard } from '../components/ProjectCard.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { projects } from '../data/projects.js'

export function AdditionalProjects() {
  const additionalProjects = projects.filter((project) => !project.featured)
  const featuredCount = projects.length - additionalProjects.length

  return (
    <section aria-labelledby="additional-projects-title" className="container-page pb-20 pt-6 sm:pb-24">
      <SectionHeading id="additional-projects-title" eyebrow="More projects" title="Additional experiments and systems." description="A few more areas of applied machine learning and generative AI work." />
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {additionalProjects.map((project, index) => <ProjectCard project={project} index={index + featuredCount} key={project.slug} />)}
      </div>
    </section>
  )
}
