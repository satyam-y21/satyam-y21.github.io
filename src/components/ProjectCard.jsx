import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export function ProjectCard({ project, index = 0 }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="surface-card group flex h-full flex-col overflow-hidden transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-accent/50"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.18), ease: 'easeOut' }}
    >
      <div className="relative flex min-h-40 items-end justify-between overflow-hidden border-b border-border bg-surface-raised p-5 sm:min-h-48 sm:p-6" aria-hidden="true">
        <span className="absolute right-5 top-0 font-display text-8xl font-semibold leading-none tracking-[-0.08em] text-foreground/[0.045] sm:right-7 sm:text-9xl">{String(index + 1).padStart(2, '0')}</span>
        <span className="eyebrow relative z-10 max-w-[75%]">{project.category}</span>
        <span className="relative z-10 shrink-0 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-muted">{project.caseStudyAvailable ? 'Case study' : 'Project overview'}</span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => (
            <li className="rounded-full border border-border px-2.5 py-1 text-xs text-muted" key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-5">
          {project.caseStudyAvailable && <a className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-foreground" href={`#/projects/${project.slug}`}>Read case study <ArrowUpRight aria-hidden="true" size={14} /></a>}
          {project.repositoryUrl && <a className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-foreground" href={project.repositoryUrl} target="_blank" rel="noreferrer">Repository <ArrowUpRight aria-hidden="true" size={14} /></a>}
          {project.demoUrl && <a className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-foreground" href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight aria-hidden="true" size={14} /></a>}
        </div>
      </div>
    </motion.article>
  )
}
