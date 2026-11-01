import { ArrowUpRight, Mail } from 'lucide-react'
import { Button } from '../components/Button.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { profile } from '../data/profile.js'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border bg-surface/50">
      <div className="container-page grid gap-8 py-20 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <SectionHeading id="contact-title" eyebrow="Contact" title="Let's talk about practical AI engineering." description="I am interested in teams building useful products with machine learning and generative AI." />
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted">
            {profile.email ? <a className="inline-flex items-center gap-2 hover:text-foreground" href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={15} />{profile.email}</a> : <span>Email address to be added</span>}
            {profile.linkedin ? <a className="inline-flex items-center gap-1 hover:text-foreground" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" size={14} /></a> : <span>LinkedIn profile to be added</span>}
            {profile.github ? <a className="inline-flex items-center gap-1 hover:text-foreground" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" size={14} /></a> : <span>GitHub profile to be added</span>}
          </div>
        </div>
        {profile.email ? <Button href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={16} /> Email me</Button> : <Button disabled title="Email address has not been added"><Mail aria-hidden="true" size={16} /> Email coming soon</Button>}
      </div>
    </section>
  )
}
