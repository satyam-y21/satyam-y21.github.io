import { SectionHeading } from '../components/SectionHeading.jsx'
import { experience } from '../data/experience.js'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="container-page py-20 sm:py-24">
      <SectionHeading id="experience-title" eyebrow="Experience" title="Professional experience." description="My AI and machine learning experience at TechAbbot Pvt Ltd." />
      <ol className="mt-9 max-w-3xl border-l border-border">
        {experience.map((role, index) => (
          <li className="relative pb-8 pl-7 last:pb-0 sm:pl-9" key={`${role.company}-${role.title}`}>
            <span className="absolute -left-[0.3rem] top-2 size-2.5 rounded-full border-2 border-accent bg-canvas" aria-hidden="true" />
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="font-semibold tracking-tight">{role.title}</h3>
                <p className="mt-1 text-sm text-muted">{role.company}</p>
              </div>
              <span className="w-fit rounded-full border border-border px-3 py-1 text-xs text-muted">{role.duration}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{role.detail}</p>
            {index === 0 && <span className="sr-only">Earlier role</span>}
          </li>
        ))}
      </ol>
    </section>
  )
}
