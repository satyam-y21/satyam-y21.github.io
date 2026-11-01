import { SectionHeading } from '../components/SectionHeading.jsx'
import { profile } from '../data/profile.js'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page py-20 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading id="about-title" eyebrow="About" title="Curious about how useful systems come together." />
        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed text-foreground">{profile.introduction}</p>
          <p className="mt-5 text-sm leading-relaxed text-muted">I am exploring opportunities in AI, machine learning, generative AI, and AI engineering across Ahmedabad, Gandhinagar / GIFT City, and Surat.</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Target job markets">
            {profile.targetMarkets.map((market) => <li className="rounded-full border border-border px-3 py-1.5 text-xs text-muted" key={market}>{market}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
