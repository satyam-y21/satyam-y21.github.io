import { SectionHeading } from '../components/SectionHeading.jsx'

const focusAreas = [
  {
    number: '01',
    title: 'Retrieval that respects document structure',
    description: 'Legal documents need boundaries, metadata, and citations to survive page breaks and closely related provisions.',
    tags: ['RAG', 'Document processing', 'Metadata'],
  },
  {
    number: '02',
    title: 'AI inside enterprise workflows',
    description: 'Natural-language interfaces can make ERP data easier to work with when they connect carefully to existing databases and workflows.',
    tags: ['Agentic systems', 'SQL Server', 'FastAPI'],
  },
  {
    number: '03',
    title: 'End-to-end machine learning systems',
    description: 'From data preparation and validation through model training, experiment tracking, and API-based inference.',
    tags: ['Scikit-learn', 'MLflow', 'FastAPI'],
  },
]

export function EngineeringFocus() {
  return (
    <section id="focus" aria-labelledby="focus-title" className="border-y border-border bg-surface/50">
      <div className="container-page py-20 sm:py-24">
        <SectionHeading id="focus-title" eyebrow="Engineering focus" title="From model ideas to practical systems." description="I am interested in the details that make AI features useful: reliable retrieval, data boundaries, and deployable interfaces." />
        <div className="mt-9 grid gap-4 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <article className="rounded-card border border-border bg-canvas p-6" key={area.number}>
              <p className="font-mono text-xs tracking-widest text-accent">{area.number}</p>
              <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight">{area.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{area.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {area.tags.map((tag) => <li className="text-xs text-muted" key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
