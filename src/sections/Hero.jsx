import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { Button } from '../components/Button.jsx'
import { profile } from '../data/profile.js'

export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const initial = shouldReduceMotion ? false : { opacity: 0, y: 14 }

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
      <div className="container-page grid min-h-[min(46rem,calc(100svh-4.5rem))] items-center gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.7fr)] lg:py-24">
        <motion.div initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: 'easeOut' }} className="max-w-3xl">
          <p className="eyebrow mb-5">AI / Machine Learning / Generative AI</p>
          <h1 id="hero-title" className="font-display text-5xl font-semibold leading-[1.06] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
            {profile.name}<span className="text-accent">.</span>
          </h1>
          <p className="mt-5 text-xl font-medium tracking-tight text-muted sm:text-2xl">{profile.title}</p>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{profile.introduction}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects">Explore projects <ArrowRight aria-hidden="true" size={16} /></Button>
            {profile.resumeAvailable ? (
              <Button href={profile.resumePath} variant="secondary" download><Download aria-hidden="true" size={16} /> Download resume</Button>
            ) : (
              <Button variant="secondary" disabled title="Resume PDF has not been added yet"><Download aria-hidden="true" size={16} /> Resume coming soon</Button>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {profile.github && <a className="underline decoration-border underline-offset-4 hover:text-foreground" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
            {profile.linkedin && <a className="underline decoration-border underline-offset-4 hover:text-foreground" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.email && <a className="underline decoration-border underline-offset-4 hover:text-foreground" href={`mailto:${profile.email}`}>Email</a>}
            {!profile.github && !profile.linkedin && !profile.email && <span>Professional profile links will be added here.</span>}
          </div>
        </motion.div>

        <motion.aside initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }} className="relative max-w-md justify-self-start lg:justify-self-end" aria-label="Target job markets">
          <div className="pointer-events-none absolute -inset-4 rounded-[2rem] border border-border/60" aria-hidden="true" />
          <div className="surface-card relative p-6 sm:p-8">
            <p className="eyebrow">Where I am focused</p>
            <h2 className="mt-3 font-display text-xl font-semibold tracking-tight">Building useful AI systems for real workflows.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">Interested in AI and machine learning engineering opportunities across:</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {profile.targetMarkets.map((market) => <li className="rounded-full border border-border bg-surface-raised px-3 py-1.5 text-xs font-medium text-foreground" key={market}>{market}</li>)}
            </ul>
          </div>
          <a href="#projects" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/30 bg-accent-soft/40 px-4 text-sm font-semibold text-accent transition-colors hover:border-accent/60 hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
            Selected engineering work <ArrowDown aria-hidden="true" size={15} />
          </a>
        </motion.aside>
      </div>
    </section>
  )
}
