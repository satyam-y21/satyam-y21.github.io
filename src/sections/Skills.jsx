import { SectionHeading } from '../components/SectionHeading.jsx'
import { skillGroups } from '../data/skills.js'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-border bg-surface/50">
      <div className="container-page py-20 sm:py-24">
        <SectionHeading id="skills-title" eyebrow="Technical skills" title="Tools and areas I work with." description="A practical toolkit across machine learning, generative AI, application development, and MLOps." />
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <section aria-label={group.name} className="rounded-card border border-border bg-canvas p-5 sm:p-6" key={group.name}>
              <h3 className="text-base font-semibold tracking-tight">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => <li className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted" key={skill}>{skill}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
