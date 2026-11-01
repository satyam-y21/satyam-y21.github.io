import { ArrowLeft, ArrowUpRight, ChevronDown } from 'lucide-react'
import { Button } from '../components/Button.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { SurfaceCard } from '../components/SurfaceCard.jsx'
import { caseStudies } from '../data/caseStudies.js'

function ArchitectureFlow({ nodes }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {nodes.map((node, index) => (
        <li className="relative flex min-h-24 items-center gap-4 rounded-xl border border-border bg-canvas p-4" key={node}>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-sm font-medium leading-snug">{node}</span>
          {index < nodes.length - 1 && <ChevronDown className="absolute -bottom-3 left-1/2 z-10 size-4 -translate-x-1/2 text-muted sm:hidden" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  )
}

function ContentList({ items }) {
  return (
    <ul className="mt-4 grid gap-3">
      {items.map((item) => <li className="flex gap-3 text-sm leading-relaxed text-muted" key={item}><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{item}</li>)}
    </ul>
  )
}

export function ProjectCaseStudy({ project }) {
  const study = caseStudies[project.slug]
  const hasProjectLinks = Boolean(project.repositoryUrl || project.demoUrl)

  if (!study) {
    return (
      <main id="main-content" className="container-page min-h-[60vh] py-16 sm:py-24">
        <Button href="#projects" variant="subtle"><ArrowLeft aria-hidden="true" size={16} /> Back to projects</Button>
        <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight">Case study not found</h1>
        <p className="mt-3 text-muted">This project does not have a case study yet.</p>
      </main>
    )
  }

  return (
    <main id="main-content" className="container-page pb-20 sm:pb-28">
      <div className="py-8">
        <Button href="#projects" variant="subtle"><ArrowLeft aria-hidden="true" size={16} /> Back to projects</Button>
      </div>

      <header className="max-w-4xl border-b border-border pb-10 sm:pb-14">
        <p className="eyebrow">{project.category}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">{project.name}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => <li className="rounded-full border border-border px-3 py-1.5 text-xs text-muted" key={technology}>{technology}</li>)}
        </ul>
      </header>

      <div className={`grid gap-10 py-10 lg:gap-16 lg:py-14 ${hasProjectLinks ? 'lg:grid-cols-[minmax(0,1fr)_18rem]' : ''}`}>
        <div className="grid content-start gap-10">
          <section aria-labelledby="overview-title">
            <SectionHeading id="overview-title" eyebrow="01 / Overview" title="Project overview" />
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{project.summary}</p>
          </section>

          <section aria-labelledby="problem-title">
            <SectionHeading id="problem-title" eyebrow="02 / Problem" title="Problem and context" />
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{study.problem}</p>
            <h3 className="mt-6 text-sm font-semibold">Why it matters</h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-muted">{study.whyItMatters}</p>
          </section>

          <section aria-labelledby="approach-title">
            <SectionHeading id="approach-title" eyebrow="03 / Technical approach" title="How the system is approached" />
            <ContentList items={study.approach} />
          </section>

          <section aria-labelledby="architecture-title">
            <SectionHeading id="architecture-title" eyebrow="04 / Architecture" title="System overview" />
            {study.architecture?.length ? (
              <div className="mt-5">
                <p className="mb-4 text-xs text-muted">High-level flow based on the project details provided.</p>
                <ArchitectureFlow nodes={study.architecture} />
              </div>
            ) : (
              <p className="mt-4 max-w-3xl rounded-xl border border-border bg-surface p-5 text-sm leading-relaxed text-muted">{study.architectureNote}</p>
            )}
          </section>

          <section aria-labelledby="challenges-title">
            <SectionHeading id="challenges-title" eyebrow="05 / Engineering challenges" title="Challenges and decisions" />
            <h3 className="mt-5 text-sm font-semibold">Challenges</h3>
            <ContentList items={study.challenges} />
            <h3 className="mt-7 text-sm font-semibold">Implementation decisions</h3>
            <ContentList items={study.decisions} />
          </section>

          <section aria-labelledby="learnings-title">
            <SectionHeading id="learnings-title" eyebrow="06 / Results and learnings" title="What the project documents" />
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{study.outcome}</p>
            <h3 className="mt-6 text-sm font-semibold">Learning</h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-muted">{study.learning}</p>
          </section>
        </div>

        {hasProjectLinks && (
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <SurfaceCard padding="p-5">
              <h2 className="text-sm font-semibold">Project links</h2>
              <div className="mt-4 grid gap-3 text-sm">
                {project.repositoryUrl && <a className="inline-flex items-center gap-2 text-accent hover:text-foreground" href={project.repositoryUrl} target="_blank" rel="noreferrer">Repository <ArrowUpRight aria-hidden="true" size={15} /></a>}
                {project.demoUrl && <a className="inline-flex items-center gap-2 text-accent hover:text-foreground" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight aria-hidden="true" size={15} /></a>}
              </div>
            </SurfaceCard>
          </aside>
        )}
      </div>
    </main>
  )
}
