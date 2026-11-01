import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading.jsx'

const retrievalProblems = [
  {
    title: 'Page breaks can sever context',
    description: 'A legal provision may continue onto another PDF page. Treating each page as an isolated chunk can separate a clause from its heading or surrounding context.',
  },
  {
    title: 'Related article numbers need precise boundaries',
    description: 'Closely related provisions such as Articles 21 and 21A can be confused when retrieval relies only on semantic similarity.',
  },
  {
    title: 'Indexes and annexures add retrieval noise',
    description: 'Navigation material and supporting sections can compete with the actual provision if document structure is discarded during ingestion.',
  },
]

export function EngineeringNotes() {
  return (
    <section id="notes" aria-labelledby="notes-title" className="border-y border-border bg-surface/50">
      <div className="container-page py-20 sm:py-24">
        <SectionHeading id="notes-title" eyebrow="Engineering notes" title="Why Legal RAG Needs Structure-Aware Retrieval." description="A practical retrieval problem from working with legal documents: the source structure carries meaning that a plain text chunk can lose." />
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {retrievalProblems.map((item) => (
            <article className="rounded-card border border-border bg-canvas p-5 sm:p-6" key={item.title}>
              <h3 className="font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 rounded-card border border-accent/25 bg-accent-soft/40 p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-foreground">Retrieval design considerations</h3>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted">Propagate structural metadata through ingestion, retrieve with provision-aware boundaries, and keep citations connected to their source. When indexed retrieval is insufficient, distinguish general legal information from claims grounded in verified indexed documents.</p>
        </div>
        <a className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-foreground" href="#projects">See the Nyayik AI project <ArrowUpRight aria-hidden="true" size={15} /></a>
      </div>
    </section>
  )
}
